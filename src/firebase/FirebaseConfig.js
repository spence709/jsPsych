import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, doc, setDoc, serverTimestamp } from 'firebase/firestore';

/**
 * Firebase configuration and data storage manager
 */
export class FirebaseConfig {
  constructor(config) {
    if (!config) {
      throw new Error('Firebase configuration is required');
    }
    this.app = initializeApp(config);
    this.db = getFirestore(this.app);
  }

  async saveExperimentData(experimentId, participantId, data) {
    try {
      const docRef = await addDoc(collection(this.db, 'experiments', experimentId, 'participants'), {
        participant_id: participantId,
        data: data,
        timestamp: serverTimestamp(),
        completed: data.completed || false
      });
      return docRef.id;
    } catch (error) {
      console.error('Error saving experiment data:', error);
      throw error;
    }
  }

  async saveTrialData(experimentId, participantId, trialData) {
    try {
      await addDoc(collection(this.db, 'experiments', experimentId, 'trials'), {
        participant_id: participantId,
        trial_data: trialData,
        timestamp: serverTimestamp()
      });
    } catch (error) {
      console.error('Error saving trial data:', error);
      throw error;
    }
  }

  async saveConsent(experimentId, participantId, consentRecord) {
    try {
      await setDoc(doc(this.db, 'experiments', experimentId, 'consents', participantId), {
        ...consentRecord,
        timestamp: serverTimestamp()
      });
    } catch (error) {
      console.error('Error saving consent:', error);
      throw error;
    }
  }

  async batchSaveTrials(experimentId, participantId, trials) {
    const promises = trials.map(trial => 
      this.saveTrialData(experimentId, participantId, trial)
    );
    return Promise.all(promises);
  }
}
