import type { NetworkId } from "@/content/networks";

/**
 * Official network marks, reproduced unmodified from first-party sources (November 2026):
 *  - TRON:      https://tron.network/favicon.svg
 *  - Ethereum:  ethereum/ethereum-org-website — public/images/assets/svgs/eth-diamond-black.svg
 *               (rendered in the current text colour, matching the black/white variants offered)
 *  - BNB Chain: bnb-chain/bnb-chain.github.io — docs/assets/bnb.svg
 * Each project's brand-usage terms should be confirmed before launch.
 */
export function NetworkLogo({
  id,
  size = 40,
  className = "",
}: {
  id: NetworkId;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    "aria-hidden": true,
    className: `shrink-0 ${className}`,
  };
  if (id === "tron") {
    return (
      <svg {...common} viewBox="290 485 2094 2094" fill="none">
        <path
          d="M1846.58 697.896L331.913 485L1177.89 2579L2344 1086.49L1846.58 697.896ZM2061.99 1059.18L1569.71 1164.51L1825.74 874.649L2061.92 1059.18H2061.99ZM1665.74 826.042L1349.76 1183.77L722.156 693.477L1665.74 826.108V826.042ZM1163.25 2136.79L628.569 813.313L1278.01 1320.69L1163.31 2136.79H1163.25ZM1313.88 2157.89L1427.39 1350.43L2048.6 1217.54L1313.95 2157.89H1313.88Z"
          fill="#EA0029"
        />
      </svg>
    );
  }
  if (id === "ethereum") {
    return (
      <svg {...common} viewBox="0 0 1920 1920" fill="currentColor">
        <path
          d="m959.8 730.9-539.8 245.4 539.8 319.1 539.9-319.1z"
          opacity=".6"
        />
        <path d="m420.2 976.3 539.8 319.1v-564.5-650.3z" opacity=".45" />
        <path d="m960 80.6v650.3 564.5l539.8-319.1z" opacity=".8" />
        <path d="m420 1078.7 539.8 760.7v-441.8z" opacity=".45" />
        <path d="m959.8 1397.6v441.8l540.2-760.7z" opacity=".8" />
      </svg>
    );
  }
  return (
    <svg {...common} viewBox="0 0 96 96" fill="none">
      <path
        d="M22.8814 14.7044L48.1429 0L73.4043 14.7044L64.117 20.1366L48.1429 10.8644L32.1687 20.1366L22.8814 14.7044ZM73.4043 33.2488L64.117 27.8166L48.1429 37.0888L32.1687 27.8166L22.8814 33.2488V44.1132L38.8555 53.3854V71.9297L48.1429 77.362L57.4302 71.9297V53.3854L73.4043 44.1132V33.2488ZM73.4043 62.6576V51.7932L64.117 57.2254V68.0898L73.4043 62.6576ZM79.9984 66.4976L64.0243 75.7698V86.6341L89.2857 71.9297V42.521L79.9984 47.9532V66.4976ZM70.7111 23.9766L79.9984 29.4088V40.2732L89.2857 34.841V23.9766L79.9984 18.5444L70.7111 23.9766ZM38.8555 79.7034V90.5678L48.1429 96L57.4302 90.5678V79.7034L48.1429 85.1356L38.8555 79.7034ZM22.8814 62.6576L32.1687 68.0898V57.2254L22.8814 51.7932V62.6576ZM38.8555 23.9766L48.1429 29.4088L57.4302 23.9766L48.1429 18.5444L38.8555 23.9766ZM16.2873 29.4088L25.5746 23.9766L16.2873 18.5444L7 23.9766V34.841L16.2873 40.2732V29.4088ZM16.2873 47.9532L7 42.521V71.9297L32.2615 86.6341V75.7698L16.2873 66.4976V47.9532Z"
        fill="#F0B90B"
      />
    </svg>
  );
}
