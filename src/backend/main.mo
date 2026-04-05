import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  type PlanInquiry = {
    name : Text;
    email : Text;
    selectedPlan : Text;
  };

  module PlanInquiry {
    public func compare(plan1 : PlanInquiry, plan2 : PlanInquiry) : Order.Order {
      switch (Text.compare(plan1.email, plan2.email)) {
        case (#equal) { Text.compare(plan1.selectedPlan, plan2.selectedPlan) };
        case (order) { order };
      };
    };
  };

  let subscribers = Map.empty<Text, ()>();
  let planInquiries = Map.empty<Text, PlanInquiry>();

  public shared ({ caller }) func addSubscriber(email : Text) : async () {
    if (subscribers.containsKey(email)) { Runtime.trap("This email is already subscribed.") };
    subscribers.add(email, ());
  };

  public shared ({ caller }) func submitPlanInquiry(name : Text, email : Text, plan : Text) : async () {
    if (planInquiries.containsKey(email)) { Runtime.trap("This email inquiry already exists.") };
    let inquiry : PlanInquiry = {
      name;
      email;
      selectedPlan = plan;
    };
    planInquiries.add(email, inquiry);
  };

  public query ({ caller }) func getInquiryCount() : async Nat {
    planInquiries.size();
  };

  public query ({ caller }) func getSubscriberCount() : async Nat {
    subscribers.size();
  };

  public query ({ caller }) func getAllPlanInquiries() : async [PlanInquiry] {
    planInquiries.values().toArray().sort();
  };
};
