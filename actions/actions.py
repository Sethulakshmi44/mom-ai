# backend/actions/actions.py

from typing import Any, Text, Dict, List
from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher
from rasa_sdk.events import SlotSet
import requests


class ActionCheckSentiment(Action):
    def name(self) -> Text:
        return "action_check_sentiment"

    def run(self, dispatcher: CollectingDispatcher,
            tracker: Tracker,
            domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:

        user_message = tracker.latest_message.get('text')

        try:
            # Call your FastAPI sentiment service
            response = requests.post(
                "http://localhost:8000/analyze",  # matches your FastAPI endpoint
                json={"text": user_message}
            )
            result = response.json()
            sentiment = result.get("label", "").lower()

            # Store sentiment in slot
            events = [SlotSet("last_sentiment", sentiment)]

            # Respond based on sentiment
            if sentiment == "positive":
                dispatcher.utter_message(text="You sound positive! 😊")
            elif sentiment == "negative":
                dispatcher.utter_message(
                    text="I'm really sorry you're feeling this way. You're not alone. ❤️"
                )
                dispatcher.utter_message(
                    text="Would you like to talk about it or should I suggest some self-care tips?"
                )
            else:
                dispatcher.utter_message(text="Thanks for sharing!")

            return events

        except Exception as e:
            dispatcher.utter_message(text=f"Oops! Sentiment check failed: {e}")
            return []


class ActionNotifyFamily(Action):
    def name(self):
        return "action_notify_family_contact"

    def run(self, dispatcher, tracker, domain):
        user_email = tracker.get_slot("email")

        if not user_email:
            dispatcher.utter_message(text="I couldn't find your contact details.")
            return []

        try:
            response = requests.post(
                "http://localhost:5000/api/notify-family",
                json={"email": user_email}
            )
            if response.status_code == 200:
                dispatcher.utter_message(
                    text="Your family contact has been notified. Help is on the way."
                )
            else:
                dispatcher.utter_message(
                    text="Sorry, there was a problem notifying your family contact."
                )
        except Exception as e:
            dispatcher.utter_message(text="Error sending notification: " + str(e))

        return []
