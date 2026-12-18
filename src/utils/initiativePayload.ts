import {
  SelfConsentBoolDtoTypeEnum,
  SelfConsentMultiTypeDtoCodeEnum,
  SelfConsentMultiTypeDtoTypeEnum,
  type OnboardingDTO,
} from '../api/generated/onboarding-web/api';

type PayloadData = {
  initiativeId: string;
  confirmedTos: boolean;
  pdndAccept: boolean;
  iseeValue: string;
  selfDeclarationAccepted: boolean;
  userMail: string;
  userMailConfirmation: string;
};

const defaultPayload = (data: PayloadData) => ({
  initiativeId: data.initiativeId,
  confirmedTos: data.confirmedTos,
  pdndAccept: data.pdndAccept,
  selfDeclarationList: [],
  userMail: data.userMail,
  userMailConfirmation: data.userMailConfirmation
});

const bonusDecoderPayload = (data: PayloadData) => ({
  ...defaultPayload(data),
  selfDeclarationList: [
    {
      _type: SelfConsentBoolDtoTypeEnum.Boolean,
      code: '1',
      accepted: data.selfDeclarationAccepted,
    },
  ],
});

const bonusElettrodomesticiPayload = (data: PayloadData) => ({
  initiativeId: data.initiativeId,
  confirmedTos: data.confirmedTos,
  pdndAccept: data.pdndAccept,
  selfDeclarationList: [
    {
      _type: SelfConsentMultiTypeDtoTypeEnum.MultiConsent,
      code: SelfConsentMultiTypeDtoCodeEnum.Isee,
      value: data.iseeValue === '3' ? '2' : data.iseeValue,
    },
    {
      _type: SelfConsentBoolDtoTypeEnum.Boolean,
      code: '1',
      accepted: data.selfDeclarationAccepted,
    },
  ],
  userMail: data.userMail,
  userMailConfirmation: data.userMailConfirmation
});

const payloadByInitiative = {
  bonusdecoder: bonusDecoderPayload,
  bonuselettrodomestici: bonusElettrodomesticiPayload,
};

export const buildInitiativePayload = (
  initiative: string,
  data: PayloadData
): OnboardingDTO => {
  const payloadBuilder = payloadByInitiative[
    initiative.toLocaleLowerCase() as keyof typeof payloadByInitiative
  ] ?? defaultPayload;

  return payloadBuilder(data);
};