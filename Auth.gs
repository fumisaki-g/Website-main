function doPost(e) {
  try {
    const request = getPostRequest_(e);
    if (request.action !== "login") {
      return jsonResponse_({ status: "error", message: "Unsupported action" });
    }

    const username = String(request.username || "").trim().toLowerCase();
    const password = String(request.password || "");
    if (!username || !password) {
      return jsonResponse_({ status: "error", message: "Invalid credentials" });
    }

    const spreadsheetId = PropertiesService.getScriptProperties().getProperty("EARTH_DATABASE_ID");
    const spreadsheet = spreadsheetId
      ? SpreadsheetApp.openById(spreadsheetId)
      : SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) throw new Error("Set Script Property EARTH_DATABASE_ID to the spreadsheet ID");

    const sheet = spreadsheet.getSheetByName("Users");
    if (!sheet) throw new Error('Missing "Users" sheet');

    const values = sheet.getDataRange().getDisplayValues();
    if (values.length < 2) {
      return jsonResponse_({ status: "error", message: "Invalid credentials" });
    }

    const columns = {};
    values[0].forEach((header, index) => {
      columns[String(header).trim().toLowerCase()] = index;
    });
    ["userid", "fullname", "username", "passwordhash", "role", "status"].forEach(name => {
      if (columns[name] === undefined) throw new Error('Missing Users column "' + name + '"');
    });

    const user = values.slice(1).find(row =>
      String(row[columns.username] || "").trim().toLowerCase() === username
    );
    const role = user ? String(user[columns.role] || "").trim().toLowerCase() : "";
    if (!user
      || String(user[columns.status] || "").trim().toLowerCase() !== "approved"
      || !user[columns.userid]
      || !user[columns.fullname]
      || !["guest", "member", "teacher", "admin"].includes(role)
      || !constantTimeEquals_(String(user[columns.passwordhash] || "").trim().toLowerCase(), sha256Hex_(password))) {
      return jsonResponse_({ status: "error", message: "Invalid credentials" });
    }

    return jsonResponse_({
      status: "success",
      userId: user[columns.userid],
      fullName: user[columns.fullname],
      role: role
    });
  } catch (error) {
    console.error("EARTH authentication error: " + error.message);
    return jsonResponse_({ status: "error", message: "Authentication service unavailable" });
  }
}

function getPostRequest_(e) {
  if (!e) return {};
  const request = Object.assign({}, e.parameter || {});
  const postData = e.postData;
  if (postData && postData.type && postData.type.toLowerCase().indexOf("application/json") === 0) {
    return JSON.parse(postData.contents || "{}");
  }
  return request;
}

function sha256Hex_(value) {
  return Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    value,
    Utilities.Charset.UTF_8
  ).map(byte => ("0" + (byte & 0xff).toString(16)).slice(-2)).join("");
}

function constantTimeEquals_(left, right) {
  let difference = left.length ^ right.length;
  const length = Math.max(left.length, right.length);
  for (let index = 0; index < length; index += 1) {
    difference |= (left.charCodeAt(index) || 0) ^ (right.charCodeAt(index) || 0);
  }
  return difference === 0;
}

function jsonResponse_(body) {
  return ContentService
    .createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}
