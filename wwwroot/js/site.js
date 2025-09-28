


function SubmitNewTask(newTaskText){
    if(newTaskText.trim() != ''){
        let newTask = $('<li>').text(newTaskText);
        $(newTask).append('<button>Remove Task</button>');
        $(newTask.children()).attr('id', 'removetask');
        $(newTask).addClass('not-completed');
        $('#todolist').append(newTask);
        $('#addtask').val('');
    }
}


$(document).ready(function() {
    $('#todolist').on('click', 'li', function() {
        if($(this).hasClass('not-completed')){
            $(this).addClass('completed');
            $(this).removeClass('not-completed');
        }
        else if ($(this).hasClass('completed')) {
            $(this).addClass('not-completed');
            $(this).removeClass('completed');
        }
    });
});


$('#myButton').on('click', function () {
    let newTaskText = $('#addtask').val();
    $(document).ready(function () {
        SubmitNewTask(newTaskText);
    })
});


$('#todolist').on('click', '#removetask', function() {
    $(this).closest('li').remove();
});


$('#addtaskform').keypress(function(e) {
    var code = e.keyCode || e.which;
    if (code === 13) { 
        let newTaskText = $('#addtask').val();
        $(document).ready(function () {
            SubmitNewTask(newTaskText);
        })
        e.preventDefault();
    }
});