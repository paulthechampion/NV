const formatComments = (count = 0) => {
  if (count === 1) {
    return "1 comment";
  } else if (count < 1000) {
    return `${count} comments`;
  } else if (count < 1_000_000) {
    let formatted = (count / 1000).toFixed(
      count % 1000 === 0 ? 0 : count % 100 < 10 ? 2 : 1
    );
    return `${formatted}k comments`;
  } else {
    let formatted = (count / 1_000_000).toFixed(
      count % 1_000_000 === 0 ? 0 : count % 100_000 < 10_000 ? 2 : 1
    );
    return `${formatted}M comments`;
  }
};

export default formatComments;
