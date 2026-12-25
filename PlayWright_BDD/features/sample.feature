Feature: Sample browser check
  As a project contributor
  I want a working browser test example
  So I can build new scenarios using Gherkin

  Scenario: Read a local sample page
    Given I open the local sample page
    Then the page title should be "BDD demo"
    And I should see the "Welcome" heading
