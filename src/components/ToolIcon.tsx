import type { ReactNode } from "react";

type ToolIconProps = {
  name: string;
};

export function ToolIcon({ name }: ToolIconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      {marks[name] ?? marks.Fallback}
    </svg>
  );
}

function Tile({ color, children }: { color: string; children: ReactNode }) {
  return (
    <>
      <rect width="32" height="32" rx="8" fill={color} />
      {children}
    </>
  );
}

const marks: Record<string, ReactNode> = {
  "Kondor+": (
    <Tile color="#5B2C8B">
      <path fill="none" stroke="#F5C451" strokeWidth="2" strokeLinecap="round" d="M6.5 20c3.4-6 7.4-8.6 12.4-9" />
      <path fill="#fff" d="M14.6 9.4 19.8 12l-5.2 2.1V9.4Z" />
      <path fill="#fff" d="M21 17.2h2.1V22h2.8v2.1H23.1V29h-2.1v-4.9H18.2V22H21v-4.8Z" />
    </Tile>
  ),
  Summit: (
    <Tile color="#1565C0">
      <path fill="#E3F2FD" d="M5 24 12.2 11.5 16.4 18l2.6-3.8L27 24H5Z" />
      <path fill="#F5C451" d="M16.4 18 21.2 11.2 27 24h-7.2L16.4 18Z" />
    </Tile>
  ),
  Murex: (
    <Tile color="#C62828">
      <path fill="#fff" d="M6.5 23.5V9.2L12 16.4 16 10.2l4 6.2 5.5-7.2v13.3h-3.1V15.2L19.2 19l-3.2-4.6L12.8 19l-3.2-3.8v8.3H6.5Z" />
    </Tile>
  ),
  "Temenos T24": (
    <Tile color="#0B6E4F">
      <path fill="#fff" d="M8.2 8.4h6.2v2.4H11v11.4H8.2V8.4Zm9.2 0h6.4v2.4h-2v11.4h-2.8V10.8h-1.6V8.4Z" />
    </Tile>
  ),
  Multifonds: (
    <Tile color="#12355B">
      <rect x="7" y="8" width="18" height="3.2" rx="1" fill="#7EC8E3" />
      <rect x="7" y="14.4" width="14" height="3.2" rx="1" fill="#fff" />
      <rect x="7" y="20.8" width="10" height="3.2" rx="1" fill="#F5C451" />
    </Tile>
  ),
  "SimCorp Dimension": (
    <Tile color="#003366">
      <path fill="#fff" d="M16 6.5 25 16 16 25.5 7 16 16 6.5Zm0 5.2L11.7 16 16 20.3 20.3 16 16 11.7Z" />
    </Tile>
  ),
  Gloss: (
    <Tile color="#1B7F4E">
      <path fill="#fff" d="M10 7.5h8.2l4.3 4.3V24.5H10V7.5Zm7.4 1.6v3.6h3.6" />
      <path fill="#fff" d="M12.6 17.2h7.6v1.8h-7.6v-1.8Zm0 3.4h5.4v1.8h-5.4v-1.8Z" />
    </Tile>
  ),
  Calypso: (
    <Tile color="#0D3B66">
      <circle cx="16" cy="15" r="8" fill="none" stroke="#4FD2FF" strokeWidth="2.2" />
      <path fill="none" stroke="#7CFFB2" strokeWidth="2" strokeLinecap="round" d="M9.2 16.2c1.6-2 3.2-2 4.8.2 1.5 2 3.1 2 4.8 0" />
    </Tile>
  ),
  Bloomberg: (
    <Tile color="#111111">
      <rect x="8" y="18" width="3.2" height="6" rx="0.6" fill="#FF6A00" />
      <rect x="14.4" y="12" width="3.2" height="12" rx="0.6" fill="#FF6A00" />
      <rect x="20.8" y="15" width="3.2" height="9" rx="0.6" fill="#FF8A33" />
    </Tile>
  ),
  "Thomson Reuters": (
    <Tile color="#FF8000">
      <path fill="#fff" d="M8 9.5h16v2.6H17.3V24h-2.8V12.1H8V9.5Z" />
    </Tile>
  ),
  Refinitiv: (
    <Tile color="#1A1A1A">
      <path fill="#F5B400" d="M10 23.5V8.5h6.4c2.8 0 4.6 1.6 4.6 4.1 0 1.8-1 3.2-2.6 3.8L22.2 23.5h-3.4l-3.4-6.4H13V23.5H10Zm3-9h3c1.3 0 2.1-.7 2.1-1.8S17.3 11 16 11h-3v3.5Z" />
    </Tile>
  ),
  Java: (
    <>
      <path fill="#E76F00" d="M12.2 4.2c.4 1.5-.8 2.2-.2 3.6M16.2 3.4c.5 1.6-.9 2.3-.2 3.8M14.4 6.2c.4 1.4-.7 2-.1 3.2" />
      <path fill="#5382A1" d="M8.2 12.2h12.2v6.2a5.2 5.2 0 0 1-5.2 5.2h-1.6a5.2 5.2 0 0 1-5.4-5V12.2Z" />
      <path fill="#E76F00" d="M20.4 13.4h2.2a2.8 2.8 0 0 1 0 5.6h-2.2v-2h1.8a1 1 0 0 0 0-2H20.4v-1.6Z" />
      <path fill="#F4C56B" d="M10.4 12.2h8.8v1.6h-8.8z" />
    </>
  ),
  ".NET": (
    <Tile color="#512BD4">
      <path fill="#fff" d="M8.2 11.2 5.2 16l3 4.8h2.6L7.6 16l3.2-4.8H8.2Zm9.2 0 3.2 4.8-3.2 4.8h2.6l3-4.8-3-4.8h-2.6Z" />
      <circle cx="16" cy="16" r="1.5" fill="#fff" />
    </Tile>
  ),
  React: (
    <>
      <g fill="none" stroke="#61DAFB" strokeWidth="1.7">
        <ellipse cx="16" cy="16" rx="11" ry="4.2" />
        <ellipse cx="16" cy="16" rx="11" ry="4.2" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="11" ry="4.2" transform="rotate(120 16 16)" />
      </g>
      <circle cx="16" cy="16" r="2.3" fill="#61DAFB" />
    </>
  ),
  Python: (
    <>
      <path fill="#3776AB" d="M15.2 3h4.6c2.2 0 3.6 1.4 3.6 3.6V11H16.2v.8h8.2v2.4c0 2.4-1.6 4-4 4.2v-2.2c0-1.6-1.3-2.8-3-2.8h-5.6c-2 0-3.4-1.4-3.4-3.4V6.6C8.4 4.4 10 3 12.2 3h3Z" />
      <path fill="#FFD43B" d="M16.8 29h-4.6c-2.2 0-3.6-1.4-3.6-3.6V21h7.2v-.8H7.6v-2.4c0-2.4 1.6-4 4-4.2v2.2c0 1.6 1.3 2.8 3 2.8h5.6c2 0 3.4 1.4 3.4 3.4v3.4c0 2.2-1.6 3.6-3.8 3.6h-3Z" />
      <circle cx="13.2" cy="6.4" r="1" fill="#fff" />
      <circle cx="18.8" cy="25.6" r="1" fill="#fff" />
    </>
  ),
  "Cloud & DevOps": (
    <>
      <path fill="#38BDF8" d="M10.2 24h11.2a4.6 4.6 0 0 0 .5-9.1 6.2 6.2 0 0 0-11.8-1.6 4.4 4.4 0 0 0 .1 10.7Z" />
      <circle cx="12" cy="18.5" r="1.3" fill="#F59E0B" />
      <circle cx="16.2" cy="18.5" r="1.3" fill="#22C55E" />
      <circle cx="20.4" cy="18.5" r="1.3" fill="#6366F1" />
    </>
  ),
  PostgreSQL: (
    <>
      <path fill="#336791" d="M9.2 22.5c-.4-4.6 1.6-9.2 6-11.2 1.2 1.6 2.6 2.2 4.4 2.2 2.2 0 3.6-1.6 5.2-2.4-.2 2.6-1.4 4.4-3.2 5.4 1.2.8 2.2 2 2.4 3.6.2 2.6-1.6 4.6-4.2 4.8-1 .8-2.2 1.6-3.6 1.6-2.4 0-3.8-1.4-4.6-3.2-.8.4-1.8.6-2.4-.8Z" />
      <circle cx="15.2" cy="14.2" r="1" fill="#fff" />
      <path fill="#336791" d="M22.6 12.2c1.6-.8 3.2-.4 4.2.8-1.4.2-2.6-.1-4.2-.8Z" />
    </>
  ),
  MySQL: (
    <>
      <path fill="#00758F" d="M5.5 19.2c2.2-6.4 7.2-9.6 12.4-7.2 2.4 1.1 4.2.4 6.6-2.2-1.2 5.2-4.4 8.2-8.8 9.2-2.6.6-5.4.2-7.6-1.2-1.6-.8-2.8-.4-2.6 1.4Z" />
      <path fill="#F29111" d="M20.8 9.2c2.2-2.4 4.8-2.8 6.6-1.6-2 .4-3.6.8-4.8 2.2-.6.6-1.2.4-1.8-.6Z" />
      <circle cx="12.4" cy="15.2" r="0.9" fill="#fff" />
    </>
  ),
  Mainframe: (
    <Tile color="#1F2937">
      <rect x="7" y="6.5" width="18" height="5" rx="1" fill="#9CA3AF" />
      <rect x="7" y="13.5" width="18" height="5" rx="1" fill="#60A5FA" />
      <rect x="7" y="20.5" width="18" height="5" rx="1" fill="#9CA3AF" />
      <circle cx="22.2" cy="9" r="0.8" fill="#22C55E" />
      <circle cx="22.2" cy="16" r="0.8" fill="#F5C451" />
      <circle cx="22.2" cy="23" r="0.8" fill="#22C55E" />
    </Tile>
  ),
  SharePoint: (
    <Tile color="#038387">
      <circle cx="16" cy="16" r="7.2" fill="none" stroke="#fff" strokeWidth="2.2" />
      <path fill="#fff" d="M14.2 11.2h3.2c1.6 0 2.6 1 2.6 2.4 0 1.6-1.2 2.6-2.8 2.6H16v4.4h-1.8v-9.4Zm1.8 3.6h1.2c.7 0 1.1-.4 1.1-1s-.4-1-1.1-1H16v2Z" />
    </Tile>
  ),
  Teradata: (
    <Tile color="#F68B1F">
      <path fill="#fff" d="M8 22.8V9.2h2.6v5.2h6.8V9.2H20.2v13.6h-2.8v-5.4h-6.8v5.4H8Z" />
    </Tile>
  ),
  "Big Data": (
    <Tile color="#0F4C81">
      <circle cx="10" cy="11" r="2.2" fill="#7DD3FC" />
      <circle cx="22" cy="11" r="2.2" fill="#7DD3FC" />
      <circle cx="16" cy="21.5" r="2.2" fill="#F5C451" />
      <path fill="none" stroke="#fff" strokeWidth="1.6" d="M12 12.2 14.6 19.2M20 12.2 17.4 19.2M12.2 11h7.6" />
    </Tile>
  ),
  MongoDB: (
    <>
      <path fill="#47A248" d="M16 3.2c2 4.2 6.2 7.4 6.2 12.2A6.2 6.2 0 0 1 9.8 15.4C9.8 10.6 14 7.4 16 3.2Z" />
      <path fill="#3D8B40" d="M16 14.2v13.2c2.2-2.4 3.4-4.6 3.4-7.2 0-2.2-1-4.2-3.4-6Z" />
    </>
  ),
  Odoo: (
    <Tile color="#714B67">
      <circle cx="16" cy="16" r="2.2" fill="#fff" />
      <circle cx="16" cy="7.4" r="1.7" fill="#fff" />
      <circle cx="23.4" cy="11.6" r="1.7" fill="#fff" />
      <circle cx="23.4" cy="20.4" r="1.7" fill="#fff" />
      <circle cx="16" cy="24.6" r="1.7" fill="#fff" />
      <circle cx="8.6" cy="20.4" r="1.7" fill="#fff" />
      <circle cx="8.6" cy="11.6" r="1.7" fill="#fff" />
    </Tile>
  ),
  SAP: (
    <Tile color="#008FD3">
      <path fill="#fff" d="M7.2 22.8V9.4h3.2l3.6 8.2 3.6-8.2h3.2v13.4h-2.6v-8.6l-3.2 7.2h-2l-3.2-7.2v8.6H7.2Z" />
    </Tile>
  ),
  Cybersecurity: (
    <Tile color="#0B3A66">
      <path fill="#7DD3FC" d="M16 5.5 25 9.2v6.4c0 5.2-3.6 8.8-9 10.9-5.4-2.1-9-5.7-9-10.9V9.2L16 5.5Z" />
      <path fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" d="M12.4 16.2 15 18.8 20.2 13.2" />
    </Tile>
  ),
  VMware: (
    <Tile color="#717074">
      <path fill="#fff" d="M6.5 20.5 10.2 12l3.2 5.2 2.4-3.6 2.2 3.6 3.2-5.2 3.6 8.5H6.5Z" />
    </Tile>
  ),
  Cisco: (
    <Tile color="#049FD9">
      <path fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" d="M6.5 18.5c2.4-4.2 5.2-6.2 9.5-6.2s7.1 2 9.5 6.2" />
      <path fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" d="M9.2 18.5c1.6-2.6 3.4-3.8 6.8-3.8s5.2 1.2 6.8 3.8" />
    </Tile>
  ),
  CyberArk: (
    <Tile color="#1B1F3B">
      <rect x="9" y="14" width="14" height="11" rx="2" fill="#F5C451" />
      <path fill="none" stroke="#fff" strokeWidth="2.2" d="M12 14v-2.2a4 4 0 0 1 8 0V14" />
      <circle cx="16" cy="19.2" r="1.3" fill="#1B1F3B" />
    </Tile>
  ),
  DB2: (
    <Tile color="#0530AD">
      <ellipse cx="16" cy="10" rx="8" ry="3.2" fill="#7EB6FF" />
      <path fill="#7EB6FF" d="M8 10v6.2c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V10c0 1.8-3.6 3.2-8 3.2S8 11.8 8 10Z" />
      <path fill="#fff" d="M8 16.2V21c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-4.8c0 1.8-3.6 3.2-8 3.2s-8-1.4-8-3.2Z" />
    </Tile>
  ),
  Oracle: <ellipse cx="16" cy="16" rx="12" ry="6.2" fill="none" stroke="#C74634" strokeWidth="4.2" />,
  "Microsoft Dynamics": (
    <>
      <rect x="3" y="3" width="12" height="12" rx="1.5" fill="#F25022" />
      <rect x="17" y="3" width="12" height="12" rx="1.5" fill="#7FBA00" />
      <rect x="3" y="17" width="12" height="12" rx="1.5" fill="#00A4EF" />
      <rect x="17" y="17" width="12" height="12" rx="1.5" fill="#FFB900" />
    </>
  ),
  Salesforce: <path fill="#00A1E0" d="M11 25h11.4a5 5 0 0 0 .6-10 7.2 7.2 0 0 0-13.8-2A4.8 4.8 0 0 0 11 25Z" />,
  Workday: (
    <>
      <circle cx="16" cy="16" r="13" fill="#0875E1" />
      <path fill="#F5A623" d="M8 19.5a8 8 0 0 1 16 0H8Z" />
      <path stroke="#fff" strokeWidth="1.6" strokeLinecap="round" d="M16 8.2v2.4M10.4 10.4l1.4 1.6M21.6 10.4l-1.4 1.6" />
    </>
  ),
  Fallback: (
    <Tile color="#1E5EC4">
      <circle cx="16" cy="16" r="5" fill="#fff" />
    </Tile>
  ),
};
