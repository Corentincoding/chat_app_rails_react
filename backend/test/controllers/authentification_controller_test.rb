require "test_helper"

class AuthentificationControllerTest < ActionDispatch::IntegrationTest
  test "should get signIn" do
    get authentification_signIn_url
    assert_response :success
  end

  test "should get signOut" do
    get authentification_signOut_url
    assert_response :success
  end

  test "should get refreshToken" do
    get authentification_refreshToken_url
    assert_response :success
  end

  test "should get createToken" do
    get authentification_createToken_url
    assert_response :success
  end
end
