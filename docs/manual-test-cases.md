| TC_ID | Module | Scenario | Type | Steps | Expected Result | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC_001 | Auth | Valid login (`standard_user`) | Positive | Enter `standard_user` and valid password, click Login | Inventory page opens | P1 | Not Run |
| TC_002 | Auth | Locked user (`locked_out_user`) | Negative | Enter `locked_out_user` and valid password, click Login | Locked-out error message appears | P1 | Not Run |
| TC_003 | Auth | Invalid password | Negative | Enter `standard_user` and wrong password, click Login | Invalid credentials error appears | P1 | Not Run |
| TC_004 | Auth | Empty fields | Negative | Click Login with blank inputs | Username required error appears | P2 | Not Run |
| TC_005 | Auth | Logout | Positive | Open menu, click Logout | Returns to login page | P2 | Not Run |
| TC_006 | Catalog | Sort Name Z-A | Positive | Select `Name (Z to A)` | Products sort reverse alphabetically | P2 | Not Run |
| TC_007 | Catalog | Sort Price Low-High | Positive | Select `Price (low to high)` | Prices appear ascending | P2 | Not Run |
| TC_008 | Catalog | Product details view | Positive | Click a product title | Title, price, and description match | P3 | Not Run |
| TC_009 | Cart | Add 1 item | Positive | Click Add to cart on 1 item | Cart badge shows `1` | P1 | Not Run |
| TC_010 | Cart | Add & remove item | Positive | Add 2 items, remove 1 | Cart badge shows `1` | P2 | Not Run |
| TC_011 | Cart | Persist after back | Edge | Open Cart, click Continue Shopping | Cart badge stays unchanged | P2 | Not Run |
| TC_012 | Checkout | Empty First Name | Negative | Leave First Name blank, click Continue | First Name required error appears | P2 | Not Run |
| TC_013 | Checkout | Empty Postal Code | Negative | Fill names, leave Postal Code blank, click Continue | Postal Code required error appears | P2 | Not Run |
| TC_014 | Checkout | Cancel on Overview | Edge | Reach Step Two, click Cancel | Returns to inventory page | P3 | Not Run |
| TC_015 | Checkout | Complete order | Positive | Fill checkout info, Continue, Finish | `Thank you for your order!` displays | P1 | Not Run |