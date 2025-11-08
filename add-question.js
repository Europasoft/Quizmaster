// key for storing custom questions in sessionStorage
const STORAGE_KEY = 'customQuestions';

const form = document.getElementById('add-question-form');
const questionInput = document.getElementById('question');
const answerInput = document.getElementById('answer');
const successMessage = document.getElementById('success-message');
const customQuestionsList = document.getElementById('custom-questions-list');

// load custom questions from sessionStorage
function loadCustomQuestions() 
{
	const stored = sessionStorage.getItem(STORAGE_KEY);
	return stored ? JSON.parse(stored) : [];
}

// save custom questions to sessionStorage
function saveCustomQuestions(questions) 
{
	sessionStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
}

// generate a unique ID for new questions
function generateId() 
{
	const questions = loadCustomQuestions();
	if (questions.length === 0) 
	{
		return 1000; // start custom questions at ID 1000
	}
	return Math.max(...questions.map(q => q.id)) + 1;
}

// add a new question
function addQuestion(questionText, answerText) 
{
	const questions = loadCustomQuestions();
	
	const newQuestion = 
	{
		id: generateId(),
		question: questionText.trim(),
		answer: answerText.trim()
	};
	
	questions.push(newQuestion);
	saveCustomQuestions(questions);
	
	return newQuestion;
}

// delete a question
function deleteQuestion(id) 
{
	let questions = loadCustomQuestions();
	questions = questions.filter(q => q.id !== id);
	saveCustomQuestions(questions);
	displayCustomQuestions();
}

// display all custom questions
function displayCustomQuestions() 
{
	const questions = loadCustomQuestions();
	
	if (questions.length === 0) 
	{
		customQuestionsList.innerHTML = '<p style="color: white; text-align: center; opacity: 0.7;">No custom questions yet</p>';
		return;
	}
	
	customQuestionsList.innerHTML = questions.map(q => `
		<div class="question-item">
			<div class="question-content">
				<strong>Q: ${q.question}</strong>
				<div>A: ${q.answer}</div>
			</div>
			<button class="btn-delete" onclick="deleteQuestion(${q.id})">Delete</button>
		</div>
	`).join('');
}

// show success message
function showSuccessMessage(message) 
{
	successMessage.textContent = message;
	successMessage.classList.add('show');
	
	setTimeout(() => 
	{
		successMessage.classList.remove('show');
	}, 3000);
}

// handle form submission
form.addEventListener('submit', (e) => 
{
	e.preventDefault();
	
	const questionText = questionInput.value;
	const answerText = answerInput.value;
	
	if (questionText && answerText) 
	{
		const newQuestion = addQuestion(questionText, answerText);
		showSuccessMessage('Question added successfully!');
		
		// clear the form
		questionInput.value = '';
		answerInput.value = '';
		
		// refresh the display
		displayCustomQuestions();
	}
});


displayCustomQuestions();

