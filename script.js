$(document).ready(function () {
    $("#form-tarefa").submit(function (event) {
        event.preventDefault();

        let tarefa = $("#tarefa").val().trim();
        if (tarefa) {
            $("#lista-tarefas").append(`<li>${tarefa}</li>`);
            $("#tarefa").val("");
        }
    });

    // Alternar estado de concluída ao clicar
    $(document).on("click", "#lista-tarefas li", function () {
        $(this).toggleClass("concluida");
    });
});
