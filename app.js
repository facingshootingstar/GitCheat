// GitCheat — Interactive Git Cheatsheet
const COMMANDS = [
    {cat:'basics',name:'Initialize',cmd:'git init',desc:'Create a new Git repository in the current directory.'},
    {cat:'basics',name:'Clone',cmd:'git clone <url>',desc:'Clone a remote repository to your local machine.'},
    {cat:'basics',name:'Status',cmd:'git status',desc:'Show the working tree status — modified, staged, untracked files.'},
    {cat:'basics',name:'Add',cmd:'git add <file>',desc:'Stage file changes for the next commit. Use "." for all files.'},
    {cat:'basics',name:'Commit',cmd:'git commit -m "message"',desc:'Record staged changes with a descriptive message.'},
    {cat:'basics',name:'Log',cmd:'git log --oneline',desc:'Show commit history in a compact one-line format.'},
    {cat:'branching',name:'Create Branch',cmd:'git branch <name>',desc:'Create a new branch without switching to it.'},
    {cat:'branching',name:'Switch Branch',cmd:'git checkout <branch>',desc:'Switch to an existing branch.'},
    {cat:'branching',name:'Create & Switch',cmd:'git checkout -b <name>',desc:'Create a new branch and switch to it immediately.'},
    {cat:'branching',name:'Merge',cmd:'git merge <branch>',desc:'Merge specified branch into the current branch.'},
    {cat:'branching',name:'Delete Branch',cmd:'git branch -d <name>',desc:'Delete a local branch (use -D to force).'},
    {cat:'branching',name:'List Branches',cmd:'git branch -a',desc:'List all local and remote branches.'},
    {cat:'remote',name:'Add Remote',cmd:'git remote add origin <url>',desc:'Add a remote repository connection.'},
    {cat:'remote',name:'Push',cmd:'git push origin <branch>',desc:'Push local commits to a remote repository.'},
    {cat:'remote',name:'Pull',cmd:'git pull origin <branch>',desc:'Fetch and merge remote changes into current branch.'},
    {cat:'remote',name:'Fetch',cmd:'git fetch',desc:'Download remote changes without merging.'},
    {cat:'remote',name:'Remote Info',cmd:'git remote -v',desc:'Show remote repository URLs.'},
    {cat:'undo',name:'Unstage',cmd:'git reset HEAD <file>',desc:'Unstage a file while keeping changes in working directory.'},
    {cat:'undo',name:'Discard Changes',cmd:'git checkout -- <file>',desc:'Discard local changes to a file.'},
    {cat:'undo',name:'Revert Commit',cmd:'git revert <hash>',desc:'Create a new commit that undoes a previous commit.'},
    {cat:'undo',name:'Reset Hard',cmd:'git reset --hard HEAD~1',desc:'Remove the last commit and discard all changes (dangerous!).'},
    {cat:'undo',name:'Amend',cmd:'git commit --amend',desc:'Modify the most recent commit message or add files.'},
    {cat:'stash',name:'Stash',cmd:'git stash',desc:'Temporarily save uncommitted changes.'},
    {cat:'stash',name:'Stash Pop',cmd:'git stash pop',desc:'Restore the most recently stashed changes.'},
    {cat:'stash',name:'Stash List',cmd:'git stash list',desc:'Show all stashed change sets.'},
    {cat:'advanced',name:'Rebase',cmd:'git rebase <branch>',desc:'Reapply commits on top of another branch.'},
    {cat:'advanced',name:'Cherry-pick',cmd:'git cherry-pick <hash>',desc:'Apply a specific commit to the current branch.'},
    {cat:'advanced',name:'Bisect',cmd:'git bisect start',desc:'Binary search to find the commit that introduced a bug.'},
    {cat:'advanced',name:'Tag',cmd:'git tag v1.0.0',desc:'Create a lightweight tag at the current commit.'},
    {cat:'advanced',name:'Diff',cmd:'git diff --staged',desc:'Show changes between staging area and last commit.'},
];

let activeCat = 'all';
const CATS = ['all','basics','branching','remote','undo','stash','advanced'];

function setCategory(cat) { activeCat = cat; document.querySelectorAll('.cat-btn').forEach(b=>b.classList.toggle('active',b.dataset.cat===cat)); render(); }

function render() {
    const query = document.getElementById('search').value.toLowerCase();
    const filtered = COMMANDS.filter(c => {
        if (activeCat !== 'all' && c.cat !== activeCat) return false;
        if (query && !`${c.name} ${c.cmd} ${c.desc}`.toLowerCase().includes(query)) return false;
        return true;
    });
    document.getElementById('commands').innerHTML = filtered.map(c =>
        `<div class="cmd-card"><div class="cmd-header"><span class="cmd-name">${c.name}</span><span class="cmd-cat">${c.cat}</span></div><div class="cmd-code" onclick="navigator.clipboard.writeText('${c.cmd.replace(/'/g,"\\'")}')" title="Click to copy">${esc(c.cmd)}</div><div class="cmd-desc">${c.desc}</div></div>`
    ).join('') || '<div style="text-align:center;padding:32px;color:var(--text3)">No commands found</div>';
}

function esc(t){const d=document.createElement('div');d.textContent=t;return d.innerHTML;}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('cats').innerHTML = CATS.map(c => `<button class="cat-btn ${c==='all'?'active':''}" data-cat="${c}" onclick="setCategory('${c}')">${c.charAt(0).toUpperCase()+c.slice(1)}</button>`).join('');
    render();
});
