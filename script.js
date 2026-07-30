function enviar(){

    var mensaje =
    document.getElementById("mensaje").value.toLowerCase();

    var respuesta="";

    if(mensaje.indexOf("hola")!=-1){

        respuesta="¡Hola! Bienvenido a Sin Piojitos 😊 aqui puedes escribir Precio, costo, horario, direccion y nuestro facebook o piojios para ver nuestro compromiso";

    }

    else if(mensaje.indexOf("precio")!=-1){

        respuesta="Nuestros precios dependen del tratamiento. Puedes escribirnos por Facebook o WhatsApp para una valoración, platicanos tu caso nos interesa brindarte tu mejor servicio.";

    }

    else if(mensaje.indexOf("costo")!=-1){

        respuesta="Tenemos un costo estandar, en caso especial necesitaria una evaluacion profesional que nosotros brindaremmos.";

    }

    else if(mensaje.indexOf("horario")!=-1){

        respuesta="Nuestro horario es de lunes a virnes de 9:00 am a 6:00 pm y sabados de 10:00 am a 3:pm.";

    }

    else if(mensaje.indexOf("direccion")!=-1 || mensaje.indexOf("ubicacion")!=-1){

        respuesta="Nos encontramos en Celaya, Guanajuato.";

    }

    else if(mensaje.indexOf("Whatsapp")!=-1){

        respuesta="Contactanos para una valoracion exacta de su caso.";

    }

    else if(mensaje.indexOf("piojos")!=-1){

        respuesta="Nuestros tratamientos eliminan piojos y liendres de forma segura.";

    }

    else{

        respuesta="Lo siento, aún estoy aprendiendo. Puedes comunicarte con nosotros por Facebook para recibir ayuda.";

    }

    var chat=document.getElementById("chat-box");

    chat.innerHTML+="<div><b>Tú:</b> "+mensaje+"</div>";

    chat.innerHTML+="<div><b>Asistente:</b> "+respuesta+"</div>";

    document.getElementById("mensaje").value="";

}