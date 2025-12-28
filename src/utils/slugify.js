const slugGenerator = (title) => {
    return title
        .toLowerCase()                // lowercase
        .trim()                       // remove leading/trailing spaces
        .replace(/[^a-zA-Z0-9]+/g, "-")  // replace spaces + special chars with hyphen
        .replace(/^-+|-+$/g, "")      // remove leading or trailing hyphens
        .replace(/-+/g, "-");         // collapse multiple hyphens
};


module.exports = slugGenerator;