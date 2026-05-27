from datetime import timedelta
import pytest
from app.core import security


def test_password_hash_and_verify():
    plain = 'MySecret1!'
    hashed = security.get_password_hash(plain)
    assert hashed != plain
    assert security.verify_password(plain, hashed)
    assert not security.verify_password('wrong-password', hashed)


def test_create_and_decode_access_token():
    data = {'sub': 'user-123', 'role': 'admin'}
    token = security.create_access_token(data, expires_delta=timedelta(minutes=1))
    decoded = security.decode_token(token)
    assert decoded['sub'] == 'user-123'
    assert decoded['role'] == 'admin'
    assert decoded['type'] == 'access'


def test_create_and_decode_refresh_token():
    data = {'sub': 'user-456', 'role': 'patient'}
    token = security.create_refresh_token(data, expires_delta=timedelta(days=1))
    decoded = security.decode_token(token)
    assert decoded['sub'] == 'user-456'
    assert decoded['role'] == 'patient'
    assert decoded['type'] == 'refresh'


def test_decode_token_invalid_raises():
    with pytest.raises(Exception):
        security.decode_token('invalid.token.value')
