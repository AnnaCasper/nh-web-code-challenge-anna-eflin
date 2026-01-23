# NH Web Code Challenge

Completed by: Anna Eflin

## Tech Stack

- React
- TypeScript
- Vite
- Ant Design

## How to Run Locally

1. Clone the repository
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Open `http://localhost:5173` in your browser

## Assumptions

## Conclusions

1. If we were to release the MVP to Production as requested, what are the limiting factors of your solution? What issues do you think the users will run into immediately?

- No caching: every search re-geocodes all clinician/lab addresses, even though they're static
- Mock Data: clinicians/labs are hardcoded - no real backend API
- Could improve performance by storing static geocoded addresses in a database
- "Crow-flies" distance not accurate: would be more accurate if we used a driving distance API
- Error handling could be improved in the geocoding function
- Address Validation: could be improved with a more robust address validation library and auto-complete options
- Performance issues: sequential geocoding blocks UI and wait time is long

2. Besides drive times, what other factors could be considered to optimize sending the right
   clinician to a patient?

- Type of visit or specialty of clinician
- Availability of clinician, lab, and patient
- Requested time and day of appointment
- Traffic patterns could be a factor in drive times
- Possibility that clinician is not always starting their journey at their home
- Lab hours: check if lab is open when clinician needs to drop off samples
- Lab sample type: some labs may not accept all types of samples
