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

  console.log('Dados em tempo real: ', currentData)
};

form.addEventListener("input", handleFormInput);