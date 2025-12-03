"use client";

import BaseButton from "../buttons/base-button";

const ReloadButton: React.FC = () => {
  const hanldeReload = () => window.location.reload();

  return (
    <BaseButton onClick={hanldeReload} className="w-fit">
      Reload
    </BaseButton>
  );
};

export default ReloadButton;
