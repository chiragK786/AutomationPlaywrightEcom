pipeline {
  agent any

  options {
    timestamps()
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '20'))
    timeout(time: 45, unit: 'MINUTES')
  }

  parameters {
    choice(
      name: 'SUITE',
      choices: ['all', 'smoke', 'regression', 'negative', 'e2e'],
      description: 'Which tagged suite to run'
    )
    choice(
      name: 'BROWSER',
      choices: ['chromium', 'firefox', 'webkit', 'all'],
      description: 'Playwright project / browser'
    )
  }

  environment {
    CI = 'true'
    BASE_URL = 'https://www.saucedemo.com'
    // Keep node modules outside workspace when possible; fall back to local install
    PLAYWRIGHT_BROWSERS_PATH = "${WORKSPACE}/.playwright-browsers"
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Setup Node') {
      steps {
        sh '''
          node -v
          npm -v
          npm ci
          npx playwright install --with-deps
        '''
      }
    }

    stage('Typecheck') {
      steps {
        sh 'npm run typecheck'
      }
    }

    stage('Run Tests') {
      steps {
        script {
          def grepFlag = ''
          if (params.SUITE != 'all') {
            grepFlag = "--grep @${params.SUITE}"
          }

          def projectFlag = ''
          if (params.BROWSER != 'all') {
            projectFlag = "--project=${params.BROWSER}"
          }

          sh "npx playwright test ${grepFlag} ${projectFlag}"
        }
      }
    }
  }

  post {
    always {
      // HTML report (Playwright)
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'playwright-report',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])

      // JUnit for Jenkins test trend graphs
      junit allowEmptyResults: true, testResults: 'test-results/junit-results.xml'

      archiveArtifacts artifacts: 'playwright-report/**,test-results/**', allowEmptyArchive: true
    }

    success {
      echo 'E2E suite passed.'
    }

    failure {
      echo 'E2E suite failed — check Playwright HTML Report and artifacts.'
    }

    cleanup {
      cleanWs(deleteDirs: true, notFailBuild: true)
    }
  }
}
