// Get all repo commits
const getCommitCount = async (owner, repo) => {
	// Repo link
    const url = `https://api.github.com/repos/${owner}/${repo}/commits?per_page=1`;

    const response = await fetch(url);

	// Get response
    if (!response.ok) {
        return console.log(new Error(`GitHub API error: ${response.status}`));
    };

	// Get internal link
    const link = response.headers.get('Link');
    if (!link) return 0;

	// Last page, commit count
    const lastPage = link.match(/&page=(\d+)>;\s*rel="last"/);

    return console.log(`\n{ Projeto com ${lastPage ? Number(lastPage[1]) : 1} commits }`);
};

// Usage
getCommitCount('fehzitu', 'Agatha-bot');