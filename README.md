# BNBStake Demo ZIP (developer fee preview updated to 4%)

## Included
- `index.html`: mobile-first dashboard demo
- `styles.css`: theme and responsive layout
- `app.js`: local reward calculator and optional wallet address/chain display
- `contracts/BNBStakeCalculatorDemo.sol`: Solidity calculator contract

## 4% developer fee update
Developer allocation preview is **4%**. Five referral levels remain 5%, 3%, 2%, 1%, 1% (total 12%). If referral levels are missing, the proposed design redirects the missing 12% to the developer. The dashboard shows 16% as the combined maximum allocation when all referral levels are present (4% developer + 12% referral).

## Safety and limits
This package is a **non-custodial-looking UI simulation only**. It does not deploy a deposit contract, accept USDT, transfer commissions, stake funds, create claims, or pay ROI. The Solidity file is a calculator-only contract with no payable functions and no token transfer support. It calculates illustrations only.

The advertised 0.8% daily simple ROI for 250 days equals 200% reward arithmetic, not evidence of sustainable income. Locked principal, referral commissions, and high fixed returns present significant risk and may trigger legal requirements. Obtain legal advice, independently verify a real yield source, and get a professional smart-contract security audit before any real-money product. Do not market returns as guaranteed.

## Deploy static website (GitHub Pages using Android)
1. Download the ZIP and extract it with your phone's Files app.
2. Sign in at GitHub and create a public repository such as `bnbstake-demo`.
3. Upload the root files `index.html`, `styles.css`, `app.js` to the repository root. Upload README if desired. The `contracts` folder can also be uploaded for source transparency.
4. Commit the uploaded files to the `main` branch.
5. Open repository Settings -> Pages.
6. Choose Deploy from a branch, `main`, folder `/(root)`, and Save.
7. Wait for deployment. URL format: `https://YOUR-USERNAME.github.io/bnbstake-demo/`.

For MetaMask connection, open the hosted HTTPS URL in the MetaMask mobile browser. The connection feature only displays the public address and reports chain status; it does not request approvals or send transactions.

## Solidity calculator contract
The calculator contract may be compiled and deployed to BSC Testnet (chain ID 97) as a demonstration. Use Remix IDE. It has no deposit, transfer, payout, or withdrawal functions.
