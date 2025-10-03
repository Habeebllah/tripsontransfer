export const getInitials = (name: string) => {
  if (!name) return "?";
  const words = name;
  const firstInitial = words[0]?.charAt(0).toUpperCase() || "";
  const secondInitial = words[1]?.charAt(0).toUpperCase() || "";

  return firstInitial + secondInitial;
};

export const getColor = (name: string) => {
  const colors = ["bg-[#1F0F94]"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export const generateRandomId = () => {
  return "id-" + Math.random().toString(36).substring(2, 11);
};

export const formatCardNumber = (num: string | undefined) => {
  if (!num) return "0000-0000-0000-0000";
  const cleaned = num.replace(/\D/g, "");
  const parts = [];
  for (let i = 0; i < 16; i += 4) {
    parts.push(cleaned.substring(i, i + 4));
  }
  return parts.join("-").padEnd(19, "0").substring(0, 19);
};

export const formatExpirationDate = (date: string | undefined) => {
  if (!date) return "00/00";
  const cleaned = date.replace(/\D/g, "");
  if (cleaned.length > 2) {
    return `${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`;
  }
  return cleaned.padEnd(4, "0").substring(0, 4);
};

export const formatCvv = (cvvNum: string | undefined) => {
  if (!cvvNum) return "0";
  return cvvNum.padEnd(3, "0").substring(0, 3);
};
