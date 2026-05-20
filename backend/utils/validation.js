const validateResourceQuality = (
    title,
    description,
    tags
) => {

    let score = 0;

    // TITLE CHECK
    if (title.length >= 10) {
        score += 1;
    }

    // DESCRIPTION CHECK
    if (description.length >= 30) {
        score += 1;
    }

    // TAG CHECK
    if (tags.length >= 3) {
        score += 1;
    }

    // FINAL RESULT
    if (score === 3) {
        return "good";
    }

    if (score === 2) {
        return "average";
    }

    return "poor";
};

module.exports = validateResourceQuality;