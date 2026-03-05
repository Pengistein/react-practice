import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';
import dayjs from 'dayjs';
export function ChatMessage({ message, sender, time }) {
  
  // const message = props.message;
  // const sender = props.sender;
  
  // const { message, sender } = props;
  
  
  /*if (sender === 'robot') {

  return (
    <div>
    <img src="images/robot.png" width="50" />
    {message}
    </div>
    );
    }*/
   return (
     <div className={sender === 'robot' ? 'robot-text' : 'user-text'}>
      {sender === 'robot' && (
        <img
        src={RobotProfileImage}
        className="chat-message-profile" />
      )}
      <div className="chat-message-text">
        {message} 
        {time && (
          <div className='chat-message-time'>
            {dayjs(time).format('h:mma')}
          </div>
        )}
      </div>
      {sender === 'user' && (
        <img
        className="chat-message-profile"
        src={UserProfileImage} />
      )}
    </div>
  );

}