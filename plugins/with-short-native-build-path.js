const {
  withGradleProperties,
  withProjectBuildGradle,
} = require('expo/config-plugins');

const OBJECT_PATH_PROPERTY = {
  type: 'property',
  key: 'expo.android.cmakeObjectPathMax',
  value: '240',
};

const MARKER = 'shortNativeBuildDirectory';
const ANCHOR = 'apply plugin: "expo-root-project"';

const createGradleSnippet = (projectName) => `if (System.getProperty('os.name').toLowerCase().contains('windows')) {
  def ${MARKER} = new File(System.getProperty('user.home'), ".cxx/${projectName}")
  subprojects { subproject ->
    ['com.android.application', 'com.android.library'].each { pluginId ->
      subproject.plugins.withId(pluginId) {
        subproject.android.externalNativeBuild.cmake.buildStagingDirectory = new File(${MARKER}, subproject.name)
      }
    }
  }
}
`;

function withObjectPathLimit(config) {
  return withGradleProperties(config, (gradleConfig) => {
    gradleConfig.modResults = [
      ...gradleConfig.modResults.filter(
        ({ key }) => key !== OBJECT_PATH_PROPERTY.key,
      ),
      OBJECT_PATH_PROPERTY,
    ];

    return gradleConfig;
  });
}

function withShortStagingDirectory(config) {
  return withProjectBuildGradle(config, (gradleConfig) => {
    const { contents } = gradleConfig.modResults;

    if (contents.includes(MARKER)) {
      return gradleConfig;
    }

    if (!contents.includes(ANCHOR)) {
      throw new Error(`Could not find ${ANCHOR} in android/build.gradle`);
    }

    gradleConfig.modResults.contents = contents.replace(
      ANCHOR,
      () => `${createGradleSnippet(config.slug)}\n${ANCHOR}`,
    );

    return gradleConfig;
  });
}

module.exports = function withShortNativeBuildPath(config) {
  return withShortStagingDirectory(withObjectPathLimit(config));
};
