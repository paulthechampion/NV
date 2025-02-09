export const getRandomAmount = (min = 20000, max = 40000) => {
  const randomAmount = Math.random() * (max - min) + min;
  return randomAmount.toFixed(2);
};

export const formatCurrency = (
  amount: any,
  locale = "en-US",
  currency = "USD"
) => {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(
    amount
  );
};
