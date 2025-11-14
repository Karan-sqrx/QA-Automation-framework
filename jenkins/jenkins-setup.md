# Jenkins CI/CD Setup Guide

This guide explains how to set up and configure Jenkins for automated Playwright test execution.

## Prerequisites

1. **Jenkins Server** (version 2.0 or higher)
2. **Node.js Plugin** installed in Jenkins
3. **Pipeline Plugin** installed in Jenkins
4. **HTML Publisher Plugin** (for test reports)
5. **Allure Plugin** (optional, for Allure reports)

## Jenkins Plugins Required

Install the following plugins via Jenkins Plugin Manager:

- **NodeJS Plugin**: For Node.js integration
- **Pipeline Plugin**: For pipeline support
- **HTML Publisher Plugin**: For publishing HTML test reports
- **Allure Plugin**: For Allure test reports (optional)
- **Slack Notification Plugin**: For notifications (optional)
- **Email Extension Plugin**: For email notifications (optional)

## Setup Steps

### 1. Configure Node.js in Jenkins

1. Go to **Jenkins** → **Manage Jenkins** → **Global Tool Configuration**
2. Under **NodeJS**, click **Add NodeJS**
3. Configure:
   - **Name**: `NodeJS-18` (or your preferred name)
   - **Version**: Select Node.js 18 or higher
   - **Install automatically**: Check this option
4. Click **Save**

### 2. Create Jenkins Pipeline Job

1. Click **New Item** in Jenkins
2. Enter a job name (e.g., `Playwright-Automation-Tests`)
3. Select **Pipeline** project type
4. Click **OK**

### 3. Configure Pipeline

1. In the job configuration:
   - **Definition**: Select **Pipeline script from SCM**
   - **SCM**: Select your version control system (Git, SVN, etc.)
   - **Repository URL**: Enter your repository URL
   - **Credentials**: Add credentials if repository is private
   - **Branch Specifier**: `*/main` or your default branch
   - **Script Path**: `Jenkinsfile` (or path to your Jenkinsfile)

2. **Build Triggers** (optional):
   - **Poll SCM**: Schedule builds (e.g., `H/15 * * * *` for every 15 minutes)
   - **GitHub hook trigger**: For automatic builds on push
   - **Build periodically**: Schedule builds at specific times

3. Click **Save**

### 4. Configure Environment Variables

You can configure environment variables in Jenkins:

1. Go to **Manage Jenkins** → **Configure System**
2. Under **Global properties**, check **Environment variables**
3. Add variables:
   - `BASE_URL`: Your application URL
   - `API_BASE_URL`: Your API URL
   - `USERNAME`: Test username
   - `PASSWORD`: Test password (use Jenkins credentials for security)

**OR** use Jenkins Credentials:

1. Go to **Manage Jenkins** → **Credentials**
2. Add credentials for sensitive data (passwords, API keys)
3. Reference them in Jenkinsfile using `credentials()` function

### 5. First Build

1. Click **Build Now** on your pipeline job
2. Monitor the build progress in **Console Output**
3. Check test results and reports after build completion

## Pipeline Parameters

The Jenkinsfile supports the following build parameters:

- **ENVIRONMENT**: Test environment (staging, production, dev)
- **BASE_URL**: Application base URL
- **API_BASE_URL**: API base URL
- **BROWSER**: Browser to test (all, chromium, firefox, webkit)
- **TEST_TAGS**: Test tags to filter (@smoke, @regression, etc.)

## Running Tests with Parameters

1. Click **Build with Parameters**
2. Select your desired parameters
3. Click **Build**

## Test Reports

After test execution, reports are available:

1. **HTML Report**: Click **HTML Report** link in build sidebar
2. **Test Results**: View in **Test Results** section
3. **Artifacts**: Download from **Artifacts** section
4. **Allure Report**: Available if Allure plugin is configured

## Notification Setup

### Slack Notifications

1. Install **Slack Notification Plugin**
2. Configure Slack in **Manage Jenkins** → **Configure System**
3. Uncomment Slack notification code in Jenkinsfile
4. Add your Slack webhook URL

### Email Notifications

1. Install **Email Extension Plugin**
2. Configure SMTP in **Manage Jenkins** → **Configure System**
3. Add email notification in Jenkinsfile post section

## Troubleshooting

### Common Issues

1. **Node.js not found**
   - Ensure Node.js plugin is installed and configured
   - Check Node.js installation path

2. **Playwright browsers not installing**
   - Check disk space
   - Verify internet connection
   - Review console output for specific errors

3. **Tests failing in CI but passing locally**
   - Check environment variables
   - Verify base URL is accessible from Jenkins
   - Review timeout settings

4. **Out of memory errors**
   - Reduce number of parallel workers
   - Increase Jenkins agent memory
   - Run tests sequentially

### Debug Mode

To debug pipeline issues:

1. Add `sh 'set -x'` at the start of script blocks
2. Use `sh 'echo $VARIABLE'` to check variable values
3. Review Jenkins console output for detailed logs

## Best Practices

1. **Use Credentials**: Store sensitive data in Jenkins credentials, not in code
2. **Parallel Execution**: Use parallel stages for faster execution
3. **Artifact Retention**: Configure build retention to save disk space
4. **Notifications**: Set up notifications for build failures
5. **Regular Maintenance**: Clean up old builds and artifacts
6. **Version Control**: Keep Jenkinsfile in version control
7. **Test Tags**: Use tags to organize and filter tests

## Advanced Configuration

### Multi-Agent Setup

For distributed testing across multiple agents:

```groovy
stage('Test') {
    parallel {
        stage('Agent 1') {
            agent { label 'linux' }
            steps { /* tests */ }
        }
        stage('Agent 2') {
            agent { label 'windows' }
            steps { /* tests */ }
        }
    }
}
```

### Matrix Builds

For testing across multiple browser/OS combinations:

```groovy
matrix {
    axes {
        axis {
            name 'BROWSER'
            values 'chromium', 'firefox', 'webkit'
        }
        axis {
            name 'OS'
            values 'linux', 'windows', 'macos'
        }
    }
    stages {
        stage('Test') {
            steps {
                sh "npm test -- --project=${BROWSER}"
            }
        }
    }
}
```

## Support

For issues or questions:
- Check Jenkins console logs
- Review Playwright documentation
- Check framework README.md

