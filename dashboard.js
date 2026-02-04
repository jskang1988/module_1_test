document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!sessionStorage.getItem('isLoggedIn')) {
        window.location.href = 'index.html';
        return;
    }

    // Display username
    const currentUser = document.getElementById('currentUser');
    if (currentUser) {
        currentUser.textContent = sessionStorage.getItem('username') || '관리자';
    }

    // Sidebar navigation
    const menuLinks = document.querySelectorAll('.sidebar-menu a[data-page]');
    const pages = document.querySelectorAll('.page');
    const headerTitle = document.querySelector('.header h1');

    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links
            menuLinks.forEach(l => l.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Hide all pages
            pages.forEach(page => page.classList.remove('active'));

            // Show selected page
            const pageId = this.dataset.page + 'Page';
            const selectedPage = document.getElementById(pageId);
            if (selectedPage) {
                selectedPage.classList.add('active');

                // Update header title
                headerTitle.textContent = this.textContent;
            }
        });
    });

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            sessionStorage.removeItem('isLoggedIn');
            sessionStorage.removeItem('username');
            window.location.href = 'index.html';
        });
    }

    // Add user button
    const addUserBtn = document.getElementById('addUserBtn');
    if (addUserBtn) {
        addUserBtn.addEventListener('click', function() {
            alert('사용자 추가 기능은 개발 중입니다.');
        });
    }

    // Edit buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-edit')) {
            alert('수정 기능은 개발 중입니다.');
        }

        if (e.target.classList.contains('btn-delete')) {
            if (confirm('정말 삭제하시겠습니까?')) {
                e.target.closest('tr').remove();
            }
        }
    });

    // Settings save button
    const settingsPage = document.getElementById('settingsPage');
    if (settingsPage) {
        const saveBtn = settingsPage.querySelector('.btn-primary');
        if (saveBtn) {
            saveBtn.addEventListener('click', function() {
                alert('설정이 저장되었습니다.');
            });
        }
    }

    // Sudoku Game
    const sudokuGrid = document.getElementById('sudokuGrid');
    if (sudokuGrid) {
        let puzzle = [];
        let solution = [];
        let selectedCell = null;

        const gameStatusElement = document.getElementById('gameStatus');
        const newGameBtn = document.getElementById('newGameBtn');
        const checkBtn = document.getElementById('checkBtn');
        const hintBtn = document.getElementById('hintBtn');
        const difficultySelect = document.getElementById('difficulty');

        // Generate a valid Sudoku solution
        function generateSolution() {
            const board = Array(9).fill(null).map(() => Array(9).fill(0));

            function isValid(board, row, col, num) {
                for (let x = 0; x < 9; x++) {
                    if (board[row][x] === num || board[x][col] === num) {
                        return false;
                    }
                }

                const startRow = Math.floor(row / 3) * 3;
                const startCol = Math.floor(col / 3) * 3;
                for (let i = 0; i < 3; i++) {
                    for (let j = 0; j < 3; j++) {
                        if (board[startRow + i][startCol + j] === num) {
                            return false;
                        }
                    }
                }
                return true;
            }

            function solve(board) {
                for (let row = 0; row < 9; row++) {
                    for (let col = 0; col < 9; col++) {
                        if (board[row][col] === 0) {
                            const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
                            for (let num of numbers) {
                                if (isValid(board, row, col, num)) {
                                    board[row][col] = num;
                                    if (solve(board)) {
                                        return true;
                                    }
                                    board[row][col] = 0;
                                }
                            }
                            return false;
                        }
                    }
                }
                return true;
            }

            solve(board);
            return board;
        }

        // Create puzzle by removing numbers
        function createPuzzle(solution, difficulty) {
            const puzzle = solution.map(row => [...row]);
            let cellsToRemove;

            switch(difficulty) {
                case 'easy': cellsToRemove = 30; break;
                case 'medium': cellsToRemove = 40; break;
                case 'hard': cellsToRemove = 50; break;
                default: cellsToRemove = 40;
            }

            while (cellsToRemove > 0) {
                const row = Math.floor(Math.random() * 9);
                const col = Math.floor(Math.random() * 9);
                if (puzzle[row][col] !== 0) {
                    puzzle[row][col] = 0;
                    cellsToRemove--;
                }
            }

            return puzzle;
        }

        // Render the grid
        function renderGrid() {
            sudokuGrid.innerHTML = '';
            for (let i = 0; i < 9; i++) {
                for (let j = 0; j < 9; j++) {
                    const cell = document.createElement('div');
                    cell.className = 'sudoku-cell';
                    cell.dataset.row = i;
                    cell.dataset.col = j;

                    if (puzzle[i][j] !== 0) {
                        cell.textContent = puzzle[i][j];
                        cell.classList.add('fixed');
                    }

                    cell.addEventListener('click', function() {
                        if (!this.classList.contains('fixed')) {
                            selectCell(this);
                        }
                    });

                    sudokuGrid.appendChild(cell);
                }
            }
        }

        // Select a cell
        function selectCell(cell) {
            document.querySelectorAll('.sudoku-cell').forEach(c => {
                c.classList.remove('selected', 'highlight');
            });

            selectedCell = cell;
            cell.classList.add('selected');

            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);

            document.querySelectorAll('.sudoku-cell').forEach(c => {
                const r = parseInt(c.dataset.row);
                const co = parseInt(c.dataset.col);
                if (r === row || co === col ||
                    (Math.floor(r / 3) === Math.floor(row / 3) &&
                     Math.floor(co / 3) === Math.floor(col / 3))) {
                    c.classList.add('highlight');
                }
            });
        }

        // Set cell value
        function setCellValue(num) {
            if (!selectedCell || selectedCell.classList.contains('fixed')) {
                return;
            }

            const row = parseInt(selectedCell.dataset.row);
            const col = parseInt(selectedCell.dataset.col);

            if (num === 0) {
                puzzle[row][col] = 0;
                selectedCell.textContent = '';
                selectedCell.classList.remove('invalid');
            } else {
                puzzle[row][col] = num;
                selectedCell.textContent = num;

                if (num !== solution[row][col]) {
                    selectedCell.classList.add('invalid');
                } else {
                    selectedCell.classList.remove('invalid');
                }
            }
        }

        // Check solution
        function checkSolution() {
            let correct = true;
            let filled = true;

            for (let i = 0; i < 9; i++) {
                for (let j = 0; j < 9; j++) {
                    if (puzzle[i][j] === 0) {
                        filled = false;
                    } else if (puzzle[i][j] !== solution[i][j]) {
                        correct = false;
                    }
                }
            }

            if (!filled) {
                gameStatusElement.textContent = '아직 완성되지 않았습니다!';
                gameStatusElement.style.background = '#fff3cd';
            } else if (correct) {
                gameStatusElement.textContent = '축하합니다! 정답입니다!';
                gameStatusElement.style.background = '#d4edda';
            } else {
                gameStatusElement.textContent = '틀린 곳이 있습니다. 다시 확인해보세요!';
                gameStatusElement.style.background = '#f8d7da';
            }

            setTimeout(() => {
                gameStatusElement.style.background = '#f0f0f0';
                if (!correct || !filled) {
                    gameStatusElement.textContent = '빈 칸에 1-9 숫자를 채우세요';
                }
            }, 3000);
        }

        // Give hint
        function giveHint() {
            const emptyCells = [];
            document.querySelectorAll('.sudoku-cell:not(.fixed)').forEach(cell => {
                const row = parseInt(cell.dataset.row);
                const col = parseInt(cell.dataset.col);
                if (puzzle[row][col] === 0) {
                    emptyCells.push(cell);
                }
            });

            if (emptyCells.length > 0) {
                const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
                selectCell(randomCell);
                const row = parseInt(randomCell.dataset.row);
                const col = parseInt(randomCell.dataset.col);
                setCellValue(solution[row][col]);
                gameStatusElement.textContent = '힌트를 제공했습니다!';
                setTimeout(() => {
                    gameStatusElement.textContent = '빈 칸에 1-9 숫자를 채우세요';
                }, 2000);
            }
        }

        // Start new game
        function newGame() {
            solution = generateSolution();
            puzzle = createPuzzle(solution, difficultySelect.value);
            selectedCell = null;
            renderGrid();
            gameStatusElement.textContent = '빈 칸에 1-9 숫자를 채우세요';
            gameStatusElement.style.background = '#f0f0f0';
        }

        // Event listeners
        newGameBtn.addEventListener('click', newGame);
        checkBtn.addEventListener('click', checkSolution);
        hintBtn.addEventListener('click', giveHint);

        document.querySelectorAll('.num-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                setCellValue(parseInt(this.dataset.num));
            });
        });

        document.addEventListener('keydown', function(e) {
            if (!sudokuGrid.closest('.page').classList.contains('active')) {
                return;
            }

            if (e.key >= '1' && e.key <= '9') {
                setCellValue(parseInt(e.key));
            } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
                setCellValue(0);
            }
        });

        // Start first game
        newGame();
    }
});
