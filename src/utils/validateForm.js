import validator from "validator";

export const validateForm = (formData, formFields) => {
  for (let field of formFields.filter(f => f.required && f.visible !== false)) {
    const value = formData[field.name];

    if (field.name === "profile_picture_url") {
      if (!value) return "Profile image is required";
      const validType = ["image/png", "image/jpeg", "image/webp", "image/jpg"].includes(value.type);
      const validSize = value.size <= 500 * 1024;
      if (!validType || !validSize) return "Only PNG/JPG/WEBP files under 500KB are allowed";
      continue;
    }

    if (
      value === null ||
      value === undefined ||
      (typeof value === "string" && value.trim() === "") ||
      (typeof value === "object" && !value?.value)
    ) {
      return `${field.label} is required`;
    }

    if (field.name === "phone" && !validator.isMobilePhone(value, "any")) {
      return "Please enter a valid phone number";
    }

    if (field.name === "companySite" && value && !validator.isURL(value, { require_protocol: true })) {
      return "Please enter a valid URL for company site";
    }

    if (field.name === "confirm_password" && value !== formData.password) {
      return "Passwords do not match";
    }
  }

  return null; // valid
};
