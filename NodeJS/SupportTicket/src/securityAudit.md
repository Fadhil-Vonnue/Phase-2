# Security Risks

## Validation Risks
 - Request params not validated
    - Added checks to see if they are of valid type
 - Request query params not validated
    - Added hpp module to solve duplicate queries
## Secure headers
 - Used helmets library
## Rate limiting

- used express-rate-limit library to add rate limit on login and other endpoints

## Size limiting

- Passed a size limit as params to express.json() middleware

## CORS

- used cors middleware