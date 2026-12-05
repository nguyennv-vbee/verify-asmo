import { countRecentFailures, findByCode, hashIp, logAttempt } from './_lib/db.js';
import { createVerifyHandler } from './_lib/verify-handler.js';

export default createVerifyHandler({ findByCode, countRecentFailures, logAttempt, hashIp });
