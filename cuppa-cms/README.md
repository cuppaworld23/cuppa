# Cuppa website editor

This project includes a Decap CMS editor at /admin/ and a build script that turns the edited homepage content into the live site. The current design and copy are included.

## One-time setup

1. Create a GitHub repository named cuppa under cuppaworld23. Upload the **contents** of this folder to the repository root, including admin/, content/, templates/, uploads/, build.py and netlify.toml. Do not upload public/ (it is generated).
2. The CMS is configured for cuppaworld23/cuppa on the main branch. If you choose a different repository name or branch, update admin/config.yml in GitHub to match.
3. In your existing Cuppa Netlify project, link that repository for continuous deployment. The included netlify.toml sets the build command to python3 build.py and the publish directory to public. Keep your existing domain attached to this project.
4. Complete the GitHub login provider setup for the CMS in Netlify. Follow https://docs.netlify.com/manage/security/secure-access-to-sites/oauth-provider-tokens/ and https://decapcms.org/docs/github-backend/ . The GitHub account used to edit needs write access to the repository.
5. Once Netlify has deployed successfully, visit https://cuppa.world/admin/ and sign in with GitHub. Open Cuppa website → Homepage, edit the fields and publish. Netlify rebuilds the site after the change is saved to the connected branch.

Do not upload only the generated public folder as your ongoing workflow. The CMS needs the connected repository to save edits and trigger builds. Keep private credentials out of the repository and do not share them in chat.

## Local preview

Run python3 build.py in this folder, then python3 -m http.server 8000 --directory public. Open http://localhost:8000. Re-run the build after changing content/home.json.

The waiting-list form is still a design preview and stores entries only in the visitor's browser. The CMS edits website content; it does not collect sign-ups or provide membership services.
