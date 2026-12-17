import { buildInitiativePayload } from '../initiativePayload';

const payloadData = {
  initiativeId: '68dd003ccce8c534d1da22bc',
  confirmedTos: true,
  pdndAccept: true,
  iseeValue: '',
  selfDeclarationAccepted: true,
  userMail: 'user@test.it',
  userMailConfirmation: 'user@test.it',
};

describe('buildInitiativePayload', () => {
  test('builds the Bonus Decoder boolean self declaration using the onboarding contract shape', () => {
    expect(buildInitiativePayload('bonusdecoder', payloadData)).toEqual({
      initiativeId: payloadData.initiativeId,
      confirmedTos: true,
      pdndAccept: true,
      selfDeclarationList: [
        { _type: 'boolean', code: '1', accepted: true },
      ],
      userMail: payloadData.userMail,
      userMailConfirmation: payloadData.userMailConfirmation,
    });
  });

  test('keeps the self declaration list empty for initiatives without a payload builder', () => {
    expect(buildInitiativePayload('unknown-initiative', payloadData).selfDeclarationList).toEqual([]);
  });
});
