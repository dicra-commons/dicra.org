/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiHelper from './ApiHelper';

export const getAllLayersConfig = (data: any) => {
  return ApiHelper.getWithHeadersAndData(
    `${import.meta.env.VITE_REACT_API_URL}getalllayers`,
    data,
  );
};
