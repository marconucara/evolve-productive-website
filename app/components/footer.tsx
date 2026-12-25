import React from "react";

export const Footer: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <footer
    className={`px-6 py-6 text-xs leading-relaxed text-center text-zinc-400 ${className}`}
  >
    <p>
      Evolve Productive OÜ · Registry code{" "}
      <a
        href="https://ariregister.rik.ee/eng/company/16906731"
        target="_blank"
        rel="noreferrer"
        className="underline duration-200 underline-offset-2 hover:text-zinc-100"
      >
        16906731
      </a>{" "}
      · <span className="whitespace-nowrap">VAT EE102700826</span>
    </p>
    <p>Registered office: Sepapaja tn 6, 15551 Tallinn, Estonia</p>
  </footer>
);
