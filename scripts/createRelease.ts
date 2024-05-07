const version = Bun.env.REF_NAME;
const githubToken = Bun.env.GITHUB_TOKEN;
const repository = Bun.env.GITHUB_REPOSITORY;

const headers = {
  Accept: "application/vnd.github+json",
  Authorization: `Bearer ${githubToken}`,
  "X-GitHub-Api-Version": "2022-11-28",
};
const createResponse = await fetch(
  `https://api.github.com/repos/${repository}/releases`,
  {
    method: "POST",
    headers,
    body: JSON.stringify({
      tag_name: version,
      name: version,
      draft: true,
      generate_release_notes: true,
    }),
  },
);

const createData: any = await createResponse.json();

const releaseId = createData.id;

console.log(`RELEASE_ID=${releaseId}`);
