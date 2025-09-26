Feature: Sanity Checks

  Scenario: Verify login and dashboard load
    Given I navigate to the login page
    # When I login with valid credentials
    # Then I should be redirected to the dashboard

  Scenario: Verify GET API returns 200 and is performant
    When I send a GET request to the runtime data API
    Then the response status should be 200
    And the response time should be less than 1000 ms
