/**
 * Data privacy utilities for anonymization and consent management
 */
export class DataPrivacy {
  static generateAnonymousId() {
    return 'participant_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  static anonymizeData(data, fieldsToRemove = ['ip_address', 'user_agent', 'geolocation']) {
    const anonymized = { ...data };
    fieldsToRemove.forEach(field => {
      delete anonymized[field];
    });
    return anonymized;
  }

  static hashIdentifier(identifier) {
    let hash = 0;
    for (let i = 0; i < identifier.length; i++) {
      const char = identifier.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return 'hashed_' + Math.abs(hash).toString(36);
  }

  static createConsentRecord(participantId, consentGiven, consentDetails = {}) {
    return {
      participant_id: participantId,
      consent_given: consentGiven,
      consent_timestamp: new Date().toISOString(),
      consent_version: consentDetails.version || '1.0',
      consent_details: consentDetails
    };
  }

  static validateConsent(consentRecord) {
    return consentRecord && 
           consentRecord.consent_given === true && 
           consentRecord.consent_timestamp &&
           consentRecord.participant_id;
  }
}
