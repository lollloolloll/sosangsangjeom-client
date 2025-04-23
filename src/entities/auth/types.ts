export interface UserStoreInfo {
  id: number;
  businessType: string;
  name: string;
  address: string;
  merchantNumber: string;
}

// PUT: /users/initial
export interface PutInitialUserRequest {
  name: string;
  email: string;
  phoneNumber: string;
  joinType: string;
  isAgreedTermsOfService: boolean;
  store: UserStoreInfo;
}
