/**
 * @fileoverview Jenkinsfile - Jenkins CI/CD Pipeline Configuration
 * 
 * Purpose:
 * This file defines the Jenkins pipeline for automated test execution. It handles
 * test execution across multiple browsers, generates reports, publishes test results,
 * and can be integrated with notification systems. The pipeline supports parallel
 * execution, artifact archiving, and test result reporting.
 * 
 * Pipeline Stages:
 * - Checkout: Get source code from repository
 * - Setup: Install dependencies and Playwright browsers
 * - Test: Execute tests across different browsers
 * - Report: Generate and publish test reports
 * - Cleanup: Clean up temporary files
 * 
 * Usage:
 * Configure this pipeline in Jenkins by pointing to this Jenkinsfile in your
 * repository. The pipeline will automatically run on code changes or scheduled builds.
 */

pipeline {
    agent any
    
    options {
        // Discard old builds to save disk space
        buildDiscarder(logRotator(numToKeepStr: '10'))
        // Timeout after 30 minutes
        timeout(time: 30, unit: 'MINUTES')
        // Add timestamps to console output
        timestamps()
    }
    
    environment {
        // Node.js version
        NODE_VERSION = '18'
        // Base URL from Jenkins credentials or parameter
        BASE_URL = "${params.BASE_URL ?: 'https://example.com'}"
        // API Base URL
        API_BASE_URL = "${params.API_BASE_URL ?: 'https://api.example.com'}"
        // Test environment
        ENVIRONMENT = "${params.ENVIRONMENT ?: 'staging'}"
        // Browser to test (all, chromium, firefox, webkit)
        BROWSER = "${params.BROWSER ?: 'all'}"
        // Test tags (smoke, regression, etc.)
        TEST_TAGS = "${params.TEST_TAGS ?: ''}"
        // CI flag
        CI = 'true'
    }
    
    parameters {
        choice(
            name: 'ENVIRONMENT',
            choices: ['staging', 'production', 'dev'],
            description: 'Test environment'
        )
        string(
            name: 'BASE_URL',
            defaultValue: 'https://example.com',
            description: 'Application base URL'
        )
        string(
            name: 'API_BASE_URL',
            defaultValue: 'https://api.example.com',
            description: 'API base URL'
        )
        choice(
            name: 'BROWSER',
            choices: ['all', 'chromium', 'firefox', 'webkit'],
            description: 'Browser to run tests on'
        )
        choice(
            name: 'TEST_TAGS',
            choices: ['', '@smoke', '@regression', '@smoke @regression'],
            description: 'Test tags to filter tests'
        )
    }
    
    stages {
        stage('Checkout') {
            steps {
                script {
                    echo 'Checking out source code...'
                    checkout scm
                }
            }
        }
        
        stage('Setup') {
            steps {
                script {
                    echo 'Setting up environment...'
                    sh '''
                        # Install Node.js version manager (nvm) if not available
                        if ! command -v node &> /dev/null; then
                            echo "Node.js not found, installing..."
                            # Add your Node.js installation steps here
                        fi
                        
                        # Display Node.js and npm versions
                        node --version
                        npm --version
                        
                        # Install dependencies
                        echo "Installing dependencies..."
                        npm ci
                        
                        # Install Playwright browsers
                        echo "Installing Playwright browsers..."
                        npx playwright install --with-deps
                    '''
                }
            }
        }
        
        stage('Lint') {
            steps {
                script {
                    echo 'Running linting checks...'
                    // Uncomment if you have linting configured
                    // sh 'npm run lint || true'
                }
            }
        }
        
        stage('Test') {
            parallel {
                stage('Chromium Tests') {
                    when {
                        anyOf {
                            expression { params.BROWSER == 'all' }
                            expression { params.BROWSER == 'chromium' }
                        }
                    }
                    steps {
                        script {
                            echo 'Running tests on Chromium...'
                            def testCommand = "npm test -- --project=chromium"
                            if (params.TEST_TAGS) {
                                testCommand += " --grep '${params.TEST_TAGS}'"
                            }
                            sh testCommand
                        }
                    }
                    post {
                        always {
                            // Archive test results
                            archiveArtifacts artifacts: 'test-results/**/*', allowEmptyArchive: true
                            archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true
                            archiveArtifacts artifacts: 'allure-results/**/*', allowEmptyArchive: true
                            // Publish HTML report
                            publishHTML([
                                reportDir: 'playwright-report',
                                reportFiles: 'index.html',
                                reportName: 'Chromium Test Report',
                                keepAll: true
                            ])
                        }
                    }
                }
                
                stage('Firefox Tests') {
                    when {
                        anyOf {
                            expression { params.BROWSER == 'all' }
                            expression { params.BROWSER == 'firefox' }
                        }
                    }
                    steps {
                        script {
                            echo 'Running tests on Firefox...'
                            def testCommand = "npm test -- --project=firefox"
                            if (params.TEST_TAGS) {
                                testCommand += " --grep '${params.TEST_TAGS}'"
                            }
                            sh testCommand
                        }
                    }
                    post {
                        always {
                            archiveArtifacts artifacts: 'test-results/**/*', allowEmptyArchive: true
                            publishHTML([
                                reportDir: 'playwright-report',
                                reportFiles: 'index.html',
                                reportName: 'Firefox Test Report',
                                keepAll: true
                            ])
                        }
                    }
                }
                
                stage('WebKit Tests') {
                    when {
                        anyOf {
                            expression { params.BROWSER == 'all' }
                            expression { params.BROWSER == 'webkit' }
                        }
                    }
                    steps {
                        script {
                            echo 'Running tests on WebKit...'
                            def testCommand = "npm test -- --project=webkit"
                            if (params.TEST_TAGS) {
                                testCommand += " --grep '${params.TEST_TAGS}'"
                            }
                            sh testCommand
                        }
                    }
                    post {
                        always {
                            archiveArtifacts artifacts: 'test-results/**/*', allowEmptyArchive: true
                            publishHTML([
                                reportDir: 'playwright-report',
                                reportFiles: 'index.html',
                                reportName: 'WebKit Test Report',
                                keepAll: true
                            ])
                        }
                    }
                }
            }
        }
        
        stage('Generate Allure Report') {
            when {
                expression { fileExists('allure-results') }
            }
            steps {
                script {
                    echo 'Generating Allure report...'
                    sh '''
                        # Install Allure commandline if not available
                        # You may need to install Allure separately
                        # allure generate allure-results -o allure-report --clean || true
                        echo "Allure report generation (install Allure CLI if needed)"
                    '''
                }
            }
            post {
                always {
                    // Publish Allure report if available
                    // allure([
                    //     results: [[path: 'allure-results']],
                    //     report: 'allure-report'
                    // ])
                }
            }
        }
    }
    
    post {
        always {
            script {
                echo 'Pipeline execution completed'
                // Clean up old test results
                sh '''
                    # Clean up old screenshots (optional)
                    find screenshots -name "*.png" -mtime +7 -delete || true
                    find logs -name "*.log" -mtime +7 -delete || true
                '''
            }
        }
        success {
            script {
                echo 'All tests passed! ✅'
                // Add success notifications here (Slack, email, etc.)
                // slackSend(
                //     color: 'good',
                //     message: "✅ Build ${env.BUILD_NUMBER} passed successfully!"
                // )
            }
        }
        failure {
            script {
                echo 'Tests failed! ❌'
                // Add failure notifications here
                // slackSend(
                //     color: 'danger',
                //     message: "❌ Build ${env.BUILD_NUMBER} failed! Check: ${env.BUILD_URL}"
                // )
            }
        }
        unstable {
            script {
                echo 'Tests are unstable! ⚠️'
            }
        }
    }
}

