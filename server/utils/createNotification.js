import Notification from "../models/Notification.js";

const createNotification = async ({
  receiver,
  sender,
  senderName,
  senderRole,
  type,
  message,
  link = "",
}) => {

  try {

    await Notification.create({
      receiver,
      sender,
      senderName,
      senderRole,
      type,
      message,
      link,
    });

  } catch (error) {

    console.log(error);

  }

};

export default createNotification;