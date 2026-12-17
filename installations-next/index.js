// [SNIPPET_REGISTRY disabled]
// [SNIPPETS_SEPARATION enabled]

async function deleteInstallation() {
  try {
    // [START delete_installation]
    const { getInstallations, deleteInstallations } = require("firebase/installations");

    const installations = getInstallations();
    await deleteInstallations(installations);
    // [END delete_installation]
  } catch (err) {
    console.error('Unable to delete installation: ', err);
  }
}

async function getInstallationId() {
  try {
    // [START get_installation_id]
    const { getInstallations, getId } = require("firebase/installations");

    const installations = getInstallations();
    const installationId = await getId(installations);
    console.log(installationId);
    // [END get_installation_id]
  } catch (err) {
    console.error('Unable to get Installation ID: ', err);
  }
}

async function getAuthenticationToken() {
  try {
    // [START get_auth_token]
    const { getInstallations, getToken } = require("firebase/installations");

    const installations = getInstallations();
    const installationToken = await getToken(installations, /* forceRefresh */ true);
    console.log(installationToken);
    // [END get_auth_token]
  } catch (err) {
    console.error('Unable to get auth token: ', err);
  }
}

function setOnIdChangeHandler() {
  try {
    // [START set_id_change_handler]
    const { getInstallations, onIdChange } = require("firebase/installations");

    const installations = getInstallations();
    onIdChange(installations, (newId) => {
      console.log(newId);
      // TODO: Handle new installation ID.
    });
    // [END set_id_change_handler]
  } catch (err) {
    console.error('Unable to set ID change handler: ', err);
  }
}
