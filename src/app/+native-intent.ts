import type { NativeIntent } from 'expo-router';

const SESSION_COOKIE_PARAM = /[?&]cookie=/;

export const redirectSystemPath: NonNullable<NativeIntent['redirectSystemPath']> = ({ path }) => {
  if (SESSION_COOKIE_PARAM.test(path)) {
    return '/';
  }

  return path;
};
