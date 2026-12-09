/* ==================================================================== */
/* 1. MAPEAMENTO DOS ELEMENTOS DO DOM                                   */
/* ==================================================================== */
const form = document.querySelector('#signature-form');
const previewRender = document.querySelector('#preview-render');
const codeOutput = document.querySelector('#code-output');
const copyBtn = document.querySelector('#copy-code-btn');
const copyStatus = document.querySelector('#copy-status');

/* ==================================================================== */
/* 2. EXTRAÇÃO DE DADOS (FORMDATA)                                      */
/* ==================================================================== */
const getFormData = (formElement) => {
  const formData = new FormData(formElement);
  return Object.fromEntries(formData.entries());
};

/* ==================================================================== */
/* 3. HIGIENIZAÇÃO E TRATAMENTO DE OPCIONAIS                            */
/* ==================================================================== */
const sanitizeData = (data) => {
  const {
    userName,
    userRole,
    userCompany,
    userPhoto,
    userTel,
    userEmail,
    userLinkedIn,
    userPortfolio
  } = data;

  const safeName = userName?.trim() || 'Seu Nome';
  const safeRole = userRole?.trim() || 'Seu Cargo';
  const safePhoto = userPhoto?.trim() || 'https://via.placeholder.com/90';

  const companyBlock = userCompany?.trim()
    ? ` | <strong>${userCompany.trim()}</strong>`
    : '';

  const telBlock = userTel?.trim()
    ? `<div style="margin-bottom: 4px;">📞 ${userTel.trim()}</div>`
    : '';

  const emailBlock = userEmail?.trim() 
    ? `<div style="margin-bottom: 4px;">✉️ <a href="mailto:${userEmail.trim()}" style="color: #0066cc; text-decoration: none;">${userEmail.trim()}</a></div>` 
    : '';

  const linkedInBlock = userLinkedIn?.trim() 
    ? `<a href="${userLinkedIn.trim()}" target="_blank" style="color: #0066cc; text-decoration: none; margin-right: 10px;">LinkedIn</a>` 
    : '';

  const portfolioBlock = userPortfolio?.trim() 
    ? `<a href="${userPortfolio.trim()}" target="_blank" style="color: #0066cc; text-decoration: none;">Portfólio</a>` 
    : '';

  return {
    safeName,
    safeRole,
    safePhoto,
    companyBlock,
    telBlock,
    emailBlock,
    linkedInBlock,
    portfolioBlock
  };
};

/* ==================================================================== */
/* 4. MOTOR DE TEMPLATE (ESTA ERA A FUNÇÃO QUE FALTAVA!)                 */
/* ==================================================================== */
const generateSignatureTemplate = (cleanData) => {
  const {
    safeName,
    safeRole,
    safePhoto,
    companyBlock,
    telBlock,
    emailBlock,
    linkedInBlock,
    portfolioBlock
  } = cleanData;

  const socialRow = (linkedInBlock || portfolioBlock)
    ? `<div style="margin-top: 8px;">${linkedInBlock}${portfolioBlock}</div>`
    : '';

  return `
<table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, Helvetica, sans-serif; font-size: 14px; color: #333333; line-height: 1.4;">
  <tr>
    <td style="padding-right: 15px; vertical-align: top;">
      <img src="${safePhoto}" alt="${safeName}" width="80" height="80" style="border-radius: 50%; display: block; object-fit: cover;" />
    </td>
    <td style="border-left: 2px solid #0066cc; padding-left: 15px; vertical-align: top;">
      <div style="font-size: 16px; font-weight: bold; color: #111111;">${safeName}</div>
      <div style="color: #666666; font-size: 13px; margin-bottom: 8px;">
        ${safeRole}${companyBlock}
      </div>
      ${telBlock}
      ${emailBlock}
      ${socialRow}
    </td>
  </tr>
</table>`.trim();
};

/* ==================================================================== */
/* 5. ATUALIZAÇÃO DA INTERFACE (ORQUESTRADOR)                           */
/* ==================================================================== */
const updateAppView = () => {
  const rawData = getFormData(form);
  const cleanData = sanitizeData(rawData);
  const signatureHTML = generateSignatureTemplate(cleanData);

  previewRender.innerHTML = signatureHTML;
  codeOutput.textContent = signatureHTML;
};

form.addEventListener('input', updateAppView);

updateAppView();


const copySignatureCode = async () => {
  const codeToCopy = codeOutput.textContent;
  const originalBtnText = '📋 Copiar Código HTML';

  try {
    await navigator.clipboard.writeText(codeToCopy);
    copyBtn.textContent = '✅ Copiado com sucesso!';
    copyBtn.disabled = true;
    copyStatus.textContent = 'Código HTML da assinatura copiado para a área de transferência com sucesso.';

    setTimeout(() => {
      copyBtn.textContent = originalBtnText;
      copyBtn.disabled = false;
      copyStatus.textContent = '';
    }, 2500);
  } catch (error) {
    console.error(error);
    copyBtn.textContent = '❌ Erro ao copiar';
    copyStatus.textContent = 'Não foi possível copiar o código. Tente manualmente.';

    setTimeout(() => {
      copyBtn.textContent = originalBtnText;
      copyBtn.disabled = false;
      copyStatus.textContent = '';
    }, 2500);
  }
};

copyBtn.addEventListener('click', copySignatureCode);