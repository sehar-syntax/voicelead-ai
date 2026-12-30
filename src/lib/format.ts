const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export const formatMoney = (value: number) => money.format(value);

export const formatNumber = (value: number) => value.toLocaleString('en-US');

export const formatDuration = (seconds: number) => {
  const whole = Math.floor(seconds);
  const mm = String(Math.floor(whole / 60)).padStart(2, '0');
  const ss = String(whole % 60).padStart(2, '0');
  return `${mm}:${ss}`;
};

export const scoreTier = (score: number) => (score >= 90 ? 'Hot' : score >= 60 ? 'Warm' : 'Low');
