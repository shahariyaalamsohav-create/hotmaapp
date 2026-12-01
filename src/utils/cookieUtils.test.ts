import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseCookies,
  stringifyCookies,
  extractUidFromCookie,
  validateFacebookCookie,
  parseProxyString,
  applyFbLanguageToUrl,
} from './cookieUtils';

test('parseCookies correctly handles standard semicolon format', () => {
  const input = 'c_user=100084920192841; xs=42%3Asome_token%3A2%3A1731000000; datr=abcXYZ123; fr=0z9y8x';
  const result = parseCookies(input);
  assert.equal(result.c_user, '100084920192841');
  assert.equal(result.xs, '42%3Asome_token%3A2%3A1731000000');
  assert.equal(result.datr, 'abcXYZ123');
  assert.equal(result.fr, '0z9y8x');
});

test('parseCookies correctly handles JSON array format from Cookie Editor', () => {
  const jsonInput = JSON.stringify([
    { name: 'c_user', value: '100099988877766' },
    { name: 'xs', value: '99%3Atoken%3A2' },
    { name: 'datr', value: 'xyz789' },
  ]);
  const result = parseCookies(jsonInput);
  assert.equal(result.c_user, '100099988877766');
  assert.equal(result.xs, '99%3Atoken%3A2');
  assert.equal(result.datr, 'xyz789');
});

test('extractUidFromCookie extracts c_user correctly', () => {
  const str = 'sb=123; c_user=100012345678901; xs=secret';
  assert.equal(extractUidFromCookie(str), '100012345678901');
});

test('extractUidFromCookie extracts pure numeric string', () => {
  assert.equal(extractUidFromCookie('100012345678901'), '100012345678901');
});

test('validateFacebookCookie identifies valid vs invalid tokens', () => {
  const valid = 'c_user=100012345678901; xs=42%3Aabc%3A2; datr=xyz';
  const validRes = validateFacebookCookie(valid);
  assert.equal(validRes.isValid, true);
  assert.equal(validRes.uid, '100012345678901');

  const invalid = 'datr=only_datr_no_user';
  const invalidRes = validateFacebookCookie(invalid);
  assert.equal(invalidRes.isValid, false);
});

test('stringifyCookies produces clean cookie string', () => {
  const obj = { c_user: '1000', xs: 'token' };
  const str = stringifyCookies(obj);
  assert.equal(str, 'c_user=1000; xs=token');
});

test('parseProxyString parses host:port and host:port:user:pass', () => {
  const simple = parseProxyString('192.168.1.1:8080');
  assert.deepEqual(simple, {
    host: '192.168.1.1',
    port: 8080,
    username: undefined,
    password: undefined,
    protocol: 'http',
    enabled: true,
  });

  const auth = parseProxyString('103.152.112.5:9090:myuser:mypass123');
  assert.deepEqual(auth, {
    host: '103.152.112.5',
    port: 9090,
    username: 'myuser',
    password: 'mypass123',
    protocol: 'http',
    enabled: true,
  });
});

test('applyFbLanguageToUrl sets locale search parameter', () => {
  const url = applyFbLanguageToUrl('https://m.facebook.com/home.php', 'bn_IN');
  assert.equal(url, 'https://m.facebook.com/home.php?locale=bn_IN');
});
