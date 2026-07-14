function getPercentage(attended, total) {
  if (total <= 0) {
    throw new Error("Total classes must be greater than 0");
  }

  return Number(((attended / total) * 100).toFixed(2));
}

function classesNeeded(attended, total, targetPercentage) {
  if (targetPercentage <= 0 || targetPercentage > 100) {
    throw new Error("Target percentage must be between 1 and 100");
  }

  let extraClasses = 0;

  while (
    ((attended + extraClasses) / (total + extraClasses)) * 100 <
    targetPercentage
  ) {
    extraClasses++;
  }

  return extraClasses;
}

function classesCanMiss(attended, total, targetPercentage) {
  if (targetPercentage <= 0 || targetPercentage > 100) {
    throw new Error("Target percentage must be between 1 and 100");
  }

  let missed = 0;

  while ((attended / (total + missed + 1)) * 100 >= targetPercentage) {
    missed++;
  }

  return missed;
}

module.exports = {
  getPercentage,
  classesNeeded,
  classesCanMiss,
};
