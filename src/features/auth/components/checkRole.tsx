const checkRole = (role: string | null): { 
  isNewEntrepreneur: boolean;
  isSmallBusinessOwner: boolean;
  isMentor: boolean;
  isInvestor: boolean;
  isPartner: boolean;
} => {
  return {
    isNewEntrepreneur: role === 'New Entrepreneur',
    isSmallBusinessOwner: role === 'Small Business Owner',
    isMentor: role === 'Mentor & Advisor',
    isInvestor: role === 'Investor',
    isPartner: role === 'Sourcing Partner',
  };
};

export default checkRole;