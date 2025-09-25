

$('#myButton').on('click', function () {
    let newTaskText = $('#addtask').val();

    if(newTaskText.trim() != ''){
        let newTask = $('<li>').text(newTaskText);
        $(newTask).append('<input type="checkbox"/>');
        $(newTask).addClass('not-completed');
        $('#todolist').append(newTask);
        $('#addtask').val('');
    }
});



$('#addtaskform').keypress(function(e) {
    var code = e.keyCode || e.which;
    if (code === 13) { 
        let newTaskText = $('#addtask').val();

        if(newTaskText.trim() != ''){
            let newTask = $('<li>').text(newTaskText);
            $(newTask).append('<input type="checkbox"/>');
            $(newTask).addClass('not-completed');
            $('#todolist').append(newTask);
            $('#addtask').val('');
        }
        e.preventDefault();
    }
});



if ($('#todolist').children('input').is(':checked')){
    $('#todolist').children().addClass('completed');
}
