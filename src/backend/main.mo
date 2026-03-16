import Int "mo:core/Int";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type Registration = {
    name : Text;
    email : Text;
    phone : Text;
    serviceInterest : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let registrations = Map.empty<Principal, Registration>();

  module Registration {
    public func compareByTimestamp(reg1 : Registration, reg2 : Registration) : Order.Order {
      Int.compare(reg1.timestamp, reg2.timestamp);
    };

    public func compareByName(reg1 : Registration, reg2 : Registration) : Order.Order {
      Text.compare(reg1.name, reg2.name);
    };
  };

  public shared ({ caller }) func submitRegistration(name : Text, email : Text, phone : Text, serviceInterest : Text, message : Text) : async () {
    switch (registrations.get(caller)) {
      case (?_) { Runtime.trap("A registration already exists for this caller.") };
      case (null) {
        let registration : Registration = {
          name;
          email;
          phone;
          serviceInterest;
          message;
          timestamp = Time.now();
        };
        registrations.add(caller, registration);
      };
    };
  };

  public shared ({ caller }) func getAllRegistrations() : async [Registration] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all registrations");
    };
    registrations.values().toArray().sort(Registration.compareByTimestamp);
  };

  public shared ({ caller }) func getRegistrationsByName() : async [Registration] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all registrations");
    };
    registrations.values().toArray().sort(Registration.compareByName);
  };

  public query ({ caller }) func getRegistration(user : Principal) : async ?Registration {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own registration");
    };
    registrations.get(user);
  };
};
