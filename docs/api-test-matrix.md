### Step 2: `docs/api-test-matrix.md` Banao
`docs` folder ke andar **`api-test-matrix.md`** banao aur ye paste karke `Ctrl + S` dabao:

```markdown
# Restful-Booker API Test Matrix

- **Target API:** `https://restful-booker.herokuapp.com`
- **Total Cases:** 20

| ID | Method & Endpoint | Scenario | Expected / Observed |
| :--- | :--- | :--- | :--- |
| `API_01` | `GET /ping` | Health check | `201` |
| `API_02` | `POST /auth` | Generate auth token | `200` + token |
| `API_03` | `POST /booking` | Create booking | `200` + `bookingid` |
| `API_04` | `GET /booking/:id` | Read booking | `200` + fields |
| `API_05` | `PUT /booking/:id` | Full update with auth | `200` |
| `API_06` | `PATCH /booking/:id` | Partial update with auth | `200` |
| `API_07` | `DELETE /booking/:id` | Delete without auth | `403` |
| `API_08` | `DELETE /booking/:id` | Delete with auth | `201` |
| `API_09` | `GET /booking/:id` | Fetch deleted booking | `404` |
| `CONTRACT_01` | `GET /booking` | Headers, `<2000ms` SLA, list schema | `200` + JSON array |
| `CONTRACT_02` | `POST /booking` | Schema, types & ISO date regex | `200` |
| `NEG_01` | `POST /auth` | Invalid credentials | `200` + `Bad credentials` quirk |
| `NEG_02` | `PUT /booking/1` | Invalid token | `403` |
| `NEG_03` | `POST /booking` | Missing required fields | `>=400` (`500` quirk) |
| `NEG_04` | `GET /booking/99999999` | Non-existent ID | `404` |
| `DDT_01` | `POST` / `GET` / `DELETE` | Aryan Patel fixture + filter + cleanup | `200` / `200` / `201` |
| `DDT_02` | `POST` / `GET` / `DELETE` | Riya Shah fixture + filter + cleanup | `200` / `200` / `201` |
| `SEC_01` | `POST` / `DELETE /booking` | XSS/SQLi strings & cleanup | Track sanitization/assertion |
| `SEC_02` | `POST /booking` | Checkout before checkin | `200`/`400`/`422` + cleanup |
| `SEC_03` | `GET /booking/:id` | Non-numeric ID | `400` / `404` |
