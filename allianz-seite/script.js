const TELEGRAM_BOT_TOKEN = ''; // Set your Telegram bot token here
const TELEGRAM_CHAT_ID = '';  // Set your Telegram chat ID here
const INVITER_ROLE = 'Allianz Hauptvertretung';

const inviteForm = document.getElementById('inviteForm');
const shareBlock = document.getElementById('shareBlock');
const referralLink = document.getElementById('referralLink');
const copyButton = document.getElementById('copyButton');
const shareEmailButton = document.getElementById('shareEmailButton');
const shareWhatsAppButton = document.getElementById('shareWhatsAppButton');
const shareSmsButton = document.getElementById('shareSmsButton');
const qrBlock = document.getElementById('qrBlock');
const qrCode = document.getElementById('qrCode');
const leadForm = document.getElementById('leadForm');
const submissionResult = document.getElementById('submissionResult');
const inviteBanner = document.getElementById('inviteBanner');
const bannerInviter = document.getElementById('bannerInviter');
const bannerRole = document.getElementById('bannerRole');
const heroPreviewName = document.getElementById('heroPreviewName');

const query = new URLSearchParams(window.location.search);
const inviterNameParam = decode(query.get('inviterName'));
const inviterRoleParam = decode(query.get('inviterRole')) || INVITER_ROLE;
const agentPhoneParam = decode(query.get('agentPhone'));

function decode(value) {
  return value ? decodeURIComponent(value) : '';
}

function buildReferralLink(name, role, phone) {
  const params = new URLSearchParams({
    inviterName: name,
    inviterRole: role,
    agentPhone: phone,
  });
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

function showToast(message, timeout = 1800) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 260);
  }, timeout);
}

function showSubmissionMessage(text) {
  submissionResult.textContent = text;
  submissionResult.hidden = false;
}

function setInviteBanner(name, role) {
  if (!name) return;
  inviteBanner.hidden = false;
  bannerInviter.textContent = name;
  bannerRole.textContent = role || INVITER_ROLE;
  if (heroPreviewName) {
    heroPreviewName.textContent = name;
  }
}

function updateQRCode(link) {
  if (!qrCode) return;
  const qrSrc = `https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=${encodeURIComponent(link)}`;
  qrCode.src = qrSrc;
  qrBlock.hidden = false;
}

function sendTelegramNotification(message) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    return;
  }

  const url = `https://api.telegram.org/bot${encodeURIComponent(TELEGRAM_BOT_TOKEN)}/sendMessage`;
  const payload = {
    chat_id: TELEGRAM_CHAT_ID,
    text: message,
    parse_mode: 'HTML',
  };

  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch((error) => {
    console.warn('Telegram send failed', error);
  });
}

if (inviterNameParam) {
  setInviteBanner(inviterNameParam, inviterRoleParam);
  const inviterNameInput = document.getElementById('inviterName');
  if (inviterNameInput) inviterNameInput.value = inviterNameParam;
}

if (agentPhoneParam) {
  const agentPhoneInput = document.getElementById('agentPhone');
  if (agentPhoneInput) agentPhoneInput.value = agentPhoneParam;
}

inviteForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const inviterName = document.getElementById('inviterName').value.trim();
  const agentPhone = document.getElementById('agentPhone').value.trim();

  if (!inviterName || !agentPhone) {
    showToast('Bitte tragen Sie Ihren Namen und Ihre Telefonnummer ein.');
    return;
  }

  const link = buildReferralLink(inviterName, INVITER_ROLE, agentPhone);
  referralLink.textContent = link;
  updateQRCode(link);
  shareBlock.hidden = false;
  submissionResult.hidden = true;
  showToast('Ihr Einladungslink wurde erstellt.');
});

if (copyButton) {
  copyButton.addEventListener('click', () => {
    const link = referralLink.textContent;
    if (!link) {
      showToast('Zuerst Link generieren.');
      return;
    }
    navigator.clipboard.writeText(link).then(() => {
      showToast('Link kopiert');
    }).catch(() => {
      showToast('Kopieren nicht möglich');
    });
  });
}

if (shareEmailButton) {
  shareEmailButton.addEventListener('click', () => {
    const link = referralLink.textContent;
    if (!link) {
      showToast('Zuerst Link generieren.');
      return;
    }
    const subject = encodeURIComponent('Sie wurden zu Allianz eingeladen');
    const body = encodeURIComponent(`Hallo!\nIch habe Ihnen einen Allianz-Einladungslink geschickt:\n\n${link}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
}

if (shareWhatsAppButton) {
  shareWhatsAppButton.addEventListener('click', () => {
    const link = referralLink.textContent;
    if (!link) {
      showToast('Zuerst Link generieren.');
      return;
    }
    const text = encodeURIComponent(`Schau dir dieses Allianz-Angebot an:\n${link}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  });
}

if (shareSmsButton) {
  shareSmsButton.addEventListener('click', () => {
    const link = referralLink.textContent;
    if (!link) {
      showToast('Zuerst Link generieren.');
      return;
    }
    const body = encodeURIComponent(`Schau dir diesen Allianz-Link an: ${link}`);
    window.location.href = `sms:?body=${body}`;
  });
}

leadForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const friendName = document.getElementById('friendName').value.trim();
  const friendPhone = document.getElementById('friendPhone').value.trim();
  const friendEmail = document.getElementById('friendEmail').value.trim();
  const serviceInterest = document.getElementById('serviceInterest').value;
  const friendMessage = document.getElementById('friendMessage').value.trim();
  const agentPhone = agentPhoneParam || document.getElementById('agentPhone').value.trim();
  const inviterName = inviterNameParam || document.getElementById('inviterName').value.trim();

  if (!friendName || !friendPhone || !friendEmail || !serviceInterest) {
    showSubmissionMessage('Bitte füllen Sie alle Pflichtfelder aus.');
    return;
  }

  const messageLines = [
    `Einladung von: ${inviterName || 'nicht angegeben'}`,
    `Berater: ${INVITER_ROLE}`,
    `Name des Kunden: ${friendName}`,
    `Telefon: ${friendPhone}`,
    `E-Mail: ${friendEmail}`,
    `Gewünschte Versicherung: ${serviceInterest}`,
    `Wünsche: ${friendMessage || 'keine'}`,
  ];

  const messageText = messageLines.join('\n');
  sendTelegramNotification(messageText);

  const smsBody = encodeURIComponent(messageText);
  const mailtoBody = encodeURIComponent(messageText);
  const smsLink = `sms:${agentPhone}?body=${smsBody}`;
  const mailtoLink = `mailto:?subject=${encodeURIComponent('Neue Allianz-Anfrage')}&body=${mailtoBody}`;

  showSubmissionMessage('Vielen Dank, wir melden uns zeitnah bei Ihnen.');

  if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    window.location.href = smsLink;
  } else {
    window.location.href = mailtoLink;
  }
});
