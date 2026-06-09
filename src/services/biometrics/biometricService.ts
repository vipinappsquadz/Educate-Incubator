import ReactNativeBiometrics from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics();

class BiometricService {
  async isAvailable() {
    try {
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();

      return {
        available,
        biometryType,
      };
    } catch (error) {
      return {
        available: false,
        biometryType: null,
      };
    }
  }

  async authenticate(
    promptMessage = 'Authenticate'
  ): Promise<boolean> {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage,
      });

      return success;
    } catch (error) {
      return false;
    }
  }
}

export default new BiometricService();