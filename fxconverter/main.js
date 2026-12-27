const amountInput = document.getElementById('amount');
const fromSelect = document.getElementById('from');
const toSelect = document.getElementById('to');
const convertButton = document.getElementById('convert');
const result = document.getElementById('result');
const swapButton = document.getElementById('swap-btn');

// 숫자와 소수점 이외의 입력 차단
amountInput.addEventListener('keydown', (e) => {
  if (['e', 'E', '+', '-'].includes(e.key)) {
    e.preventDefault();
  }
});

async function convert() {
  const amount = parseFloat(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (isNaN(amount) || amount < 0) {
    result.textContent = '올바른 금액을 입력하세요.';
    return;
  }

  try {
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    if (!response.ok) throw new Error('API 오류');

    const data = await response.json();
    const converted = amount * data.rates[to];

    result.textContent = `${amount.toLocaleString()} ${from} = ${converted.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${to}`;
  } catch (error) {
    result.textContent = '환율 정보를 가져오지 못했습니다.';
  }
}

convertButton.addEventListener('click', convert);

// From과 To 통화를 서로 바꾸고, 금액이 있으면 바로 변환
swapButton.addEventListener('click', () => {
  [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];

  if (amountInput.value !== '') {
    convert();
  }
});
