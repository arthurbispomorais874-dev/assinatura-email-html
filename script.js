/* Mapeando os Elementos da DOM */

const form = document.querySelector('#signature-form');
const previewRender = document.querySelector('#preview-render');
const codeOutput = document.querySelector('#code-output');
const copyBtn = document.querySelector('#copy-code-btn');
const copyStatus = document.querySelector('#copy-status');

const getFormData = (formElement) => {

    const formData = new FormData(formElement);


    return Object.fromEntries(formData.entries());
};


const handleFormInput = () => {
  
  const currentData = getFormData(form);

  form.addEventListener("input", updateAppView);

  updateAppView();
};

form.addEventListener("input", handleFormInput);

// ==================================================================== //

const sanitizeData = (data) => {
  // Desestruturação: extraímos cada campo do objeto que veio do FormData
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
const safeRole = userRole?.trim() || 'Seu cargo';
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

const updateAppView = () => {

    const rawData = getFormData(form);

    const cleanData = sanitizeData(rawData);

    const signatureHTML = generateSignatureTemplate(cleanData);

    previewRender.innerHTML = signatureHTML;

    codeOutput.textContent = signatureHTML;
}

