// Debug script for MECHFIL Registration - Google Sheets Integration
async function debugRegistration() {
    console.log('🔍 DEBUGGING MECHFIL Registration - Google Sheets Integration');
    console.log('=' .repeat(60));

    const scriptUrl = 'https://script.google.com/macros/s/AKfycbxNH8lYszdrDik-0Hudhl9Wi-MFAgi4lQhN9ZAiZqPlNUPMZh2ILRQi5TVIez5Y8-XI/exec';

    // Test 1: Check if URL is accessible (GET request)
    console.log('📡 TEST 1: Checking URL accessibility (GET request)');
    try {
        const getResponse = await fetch(scriptUrl, {
            method: 'GET',
            redirect: 'follow'
        });
        console.log(`   Status: ${getResponse.status} ${getResponse.statusText}`);
        if (getResponse.ok) {
            const getResult = await getResponse.text();
            console.log('   ✅ GET request successful');
            console.log('   Response preview:', getResult.substring(0, 100) + '...');
        } else {
            console.log('   ⚠️ GET request failed - this might be normal for POST-only scripts');
        }
    } catch (error) {
        console.log('   ❌ GET request error:', error.message);
    }

    console.log('\n' + '-'.repeat(40));

    // Test 2: Try with different Content-Type headers
    console.log('📤 TEST 2: Testing with different request formats');

    // Test 2a: FormData (current implementation)
    console.log('   2a: Testing FormData POST...');
    try {
        const formData = new FormData();
        formData.append('registrationId', `DEBUG-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 8)}`.toUpperCase());
        formData.append('fullName', 'Debug Test User');
        formData.append('department', 'cse');
        formData.append('email', 'debug@example.com');
        formData.append('phone', '9876543210');
        formData.append('year', '3');
        formData.append('event', 'dance');
        formData.append('teamMembers', 'Participants: Debug Test User');
        formData.append('message', 'Experience: Debug test | Requirements: None');
        formData.append('registrationDate', new Date().toISOString());
        formData.append('status', 'pending');

        const formDataResponse = await fetch(scriptUrl, {
            method: 'POST',
            body: formData,
            redirect: 'follow'
        });

        console.log(`      Status: ${formDataResponse.status} ${formDataResponse.statusText}`);
        console.log(`      Headers:`, Object.fromEntries(formDataResponse.headers.entries()));

        if (formDataResponse.ok) {
            const result = await formDataResponse.text();
            console.log('      ✅ SUCCESS with FormData!');
            console.log('      Response:', result);
        } else {
            const errorText = await formDataResponse.text();
            console.log('      ❌ FAILED with FormData');
            console.log('      Error response:', errorText);
        }
    } catch (error) {
        console.log('      ❌ FormData request error:', error.message);
    }

    // Test 2b: JSON data
    console.log('   2b: Testing JSON POST...');
    try {
        const jsonData = {
            registrationId: `DEBUG-JSON-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 8)}`.toUpperCase(),
            fullName: 'Debug JSON User',
            department: 'cse',
            email: 'debug-json@example.com',
            phone: '9876543210',
            year: '3',
            event: 'dance',
            teamMembers: 'Participants: Debug JSON User',
            message: 'Experience: Debug JSON test | Requirements: None',
            registrationDate: new Date().toISOString(),
            status: 'pending'
        };

        const jsonResponse = await fetch(scriptUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(jsonData),
            redirect: 'follow'
        });

        console.log(`      Status: ${jsonResponse.status} ${jsonResponse.statusText}`);

        if (jsonResponse.ok) {
            const result = await jsonResponse.text();
            console.log('      ✅ SUCCESS with JSON!');
            console.log('      Response:', result);
        } else {
            const errorText = await jsonResponse.text();
            console.log('      ❌ FAILED with JSON');
            console.log('      Error response:', errorText);
        }
    } catch (error) {
        console.log('      ❌ JSON request error:', error.message);
    }

    // Test 2c: URL-encoded form data
    console.log('   2c: Testing URL-encoded POST...');
    try {
        const urlEncodedData = new URLSearchParams();
        urlEncodedData.append('registrationId', `DEBUG-URL-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 8)}`.toUpperCase());
        urlEncodedData.append('fullName', 'Debug URL User');
        urlEncodedData.append('department', 'cse');
        urlEncodedData.append('email', 'debug-url@example.com');
        urlEncodedData.append('phone', '9876543210');
        urlEncodedData.append('year', '3');
        urlEncodedData.append('event', 'dance');
        urlEncodedData.append('teamMembers', 'Participants: Debug URL User');
        urlEncodedData.append('message', 'Experience: Debug URL test | Requirements: None');
        urlEncodedData.append('registrationDate', new Date().toISOString());
        urlEncodedData.append('status', 'pending');

        const urlResponse = await fetch(scriptUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: urlEncodedData.toString(),
            redirect: 'follow'
        });

        console.log(`      Status: ${urlResponse.status} ${urlResponse.statusText}`);

        if (urlResponse.ok) {
            const result = await urlResponse.text();
            console.log('      ✅ SUCCESS with URL-encoded!');
            console.log('      Response:', result);
        } else {
            const errorText = await urlResponse.text();
            console.log('      ❌ FAILED with URL-encoded');
            console.log('      Error response:', errorText);
        }
    } catch (error) {
        console.log('      ❌ URL-encoded request error:', error.message);
    }

    console.log('\n' + '='.repeat(60));
    console.log('🔧 DEBUGGING COMPLETE');
    console.log('\n📋 TROUBLESHOOTING STEPS:');
    console.log('1. Check Google Apps Script deployment settings');
    console.log('2. Ensure "Who has access" is set to "Anyone"');
    console.log('3. Verify the script URL is correct');
    console.log('4. Check if your Apps Script has doPost() function');
    console.log('5. Test the web app URL directly in browser');

    console.log('\n💡 If all tests fail with 401, the issue is likely:');
    console.log('   - Apps Script not deployed as web app');
    console.log('   - Access permissions not set to "Anyone"');
    console.log('   - Invalid or expired deployment URL');
}

// Run the debug test
debugRegistration();
